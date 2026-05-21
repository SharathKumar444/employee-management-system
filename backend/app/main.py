from fastapi import FastAPI

app = FastAPI()


@app.get("/")
def home():
    return {
        "message": "Employee Management Backend Running"
    }


@app.get("/employees")
def get_employees():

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