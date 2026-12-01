
from sqlalchemy import select, update
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession

from fastapi import HTTPException
from app.models.order import Order, OrderItem
from app.models.product import Product


async def get_user_orders(
    db: AsyncSession,
    user_id: int
) -> list[Order]:

    result = await db.scalars(
        select(Order)
        .options(selectinload(Order.items))
        .where(Order.user_id == user_id)
        .order_by(Order.created_at.desc())
    )

    return list(result.all())


async def create_purchase_order(
    db: AsyncSession, user_id: int, product_id: int, quantity: int
) -> Order:
    """Одна транзакция: атомарное списание остатка и создание заказа."""
    try:
        # UPDATE с условием защищает от продажи товара сверх остатка.
        updated = (await db.execute(
            update(Product)
            .where(Product.id == product_id, Product.stock >= quantity)
            .values(stock=Product.stock - quantity)
            .returning(Product.name, Product.price)
        )).one_or_none()

        if updated is None:
            exists = await db.scalar(select(Product.id).where(Product.id == product_id))
            if exists is None:
                raise HTTPException(status_code=404, detail="Товар не найден")
            raise HTTPException(status_code=409, detail="Недостаточно товара на складе")

        name, price = updated
        order = Order(
            user_id=user_id,
            status="created",
            total_amount=price * quantity,
            items=[OrderItem(
                product_id=product_id,
                product_name=name,
                quantity=quantity,
                unit_price=price,
            )],
        )
        db.add(order)
        await db.commit()
        await db.refresh(order)
        await db.refresh(order, attribute_names=["items"])
        return order
    except Exception:
        # Если заказ не записался, списание товара тоже отменится.
        await db.rollback()
        raise
