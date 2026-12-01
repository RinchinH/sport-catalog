
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_db, current_user
from app.models.user import User
from app.schemas.order import OrderResponse, PurchaseRequest
from app.services.orders import get_user_orders, create_purchase_order


router = APIRouter(
    prefix="/api/orders",
    tags=["Заказы"]
)


@router.get(
    "",
    response_model=list[OrderResponse]
)
async def list_my_orders(
    db: AsyncSession = Depends(get_db),
    user: User = Depends(current_user)
):
    return await get_user_orders(
        db,
        user.id
    )


@router.post("", response_model=OrderResponse, status_code=201)
async def purchase_product(
    data: PurchaseRequest,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(current_user),
):
    return await create_purchase_order(
        db, user.id, data.product_id, data.quantity
    )
