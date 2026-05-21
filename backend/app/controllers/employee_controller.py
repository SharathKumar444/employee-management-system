from app.database.employee_data import employees


def get_employees():

    return employees


def get_employee(employee_id):

    employee = next(
        (
            emp
            for emp in employees
            if emp["id"] == employee_id
        ),
        None
    )

    return employee