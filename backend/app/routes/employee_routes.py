from fastapi import APIRouter
from fastapi import HTTPException

from app.controllers.employee_controller import (
get_employees,
get_employee
)

from app.utils.response import (
success_response
)

router = APIRouter()


@router.get("/employees")

def employees_list():

    return success_response(
        get_employees()
    )


@router.get(
"/employees/{employee_id}"
)

def employee_detail(
employee_id:int
):

    employee = get_employee(
        employee_id
    )

    if not employee:

        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    return success_response(
        employee
    )