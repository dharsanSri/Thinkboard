from pydantic import BaseModel, Field, BeforeValidator
from typing import Annotated, Optional
from datetime import datetime

# Convert MongoDB ObjectId to string for JSON serialization
PyObjectId = Annotated[str, BeforeValidator(str)]

class NoteBase(BaseModel):
    title: str = Field(..., min_length=1, description="The title of the note")
    content: str = Field(..., min_length=1, description="The content of the note")

class NoteCreate(NoteBase):
    pass

class NoteUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1)
    content: Optional[str] = Field(None, min_length=1)

class NoteResponse(NoteBase):
    id: PyObjectId = Field(alias="_id")
    createdAt: Optional[datetime] = None
    updatedAt: Optional[datetime] = None

    class Config:
        populate_by_name = True
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }
