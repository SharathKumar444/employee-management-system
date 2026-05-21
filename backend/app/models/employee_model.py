from pydantic import BaseModel


class Employee(BaseModel):

    id:int
    name:str
    department:str
    status:str
    email:str