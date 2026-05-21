from fastapi import FastAPI

app = FastAPI()


@app.get("/")
def home():
    return {
        "message": "Employee Management System API Running"
    }


@app.get("/employees")
def employees():

    return [

        {
            "id": 1,
            "name": "John Doe",
            "department": "IT"
        },

        {
            "id": 2,
            "name": "Jane Smith",
            "department": "HR"
        }

    ]