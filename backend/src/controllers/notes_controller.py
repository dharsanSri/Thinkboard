from datetime import datetime, timezone
from bson import ObjectId
from fastapi import HTTPException, status
from src.config.db import get_db
from src.models.note import NoteCreate, NoteUpdate

def get_collection():
    db = get_db()
    return db["notes"]

async def get_all_notes():
    collection = get_collection()
    notes = []
    async for note in collection.find():
        notes.append(note)
    return notes

async def create_note(note_data: NoteCreate):
    collection = get_collection()
    now = datetime.now(timezone.utc)
    
    note_dict = note_data.model_dump()
    note_dict["createdAt"] = now
    note_dict["updatedAt"] = now
    
    result = await collection.insert_one(note_dict)
    created_note = await collection.find_one({"_id": result.inserted_id})
    return created_note

async def update_note(note_id: str, note_data: NoteUpdate):
    collection = get_collection()
    
    if not ObjectId.is_valid(note_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid note ID"
        )
        
    update_dict = {k: v for k, v in note_data.model_dump(exclude_unset=True).items() if v is not None}
    if not update_dict:
        existing = await collection.find_one({"_id": ObjectId(note_id)})
        if not existing:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Note with ID {note_id} not found"
            )
        return existing
        
    update_dict["updatedAt"] = datetime.now(timezone.utc)
    
    result = await collection.update_one(
        {"_id": ObjectId(note_id)},
        {"$set": update_dict}
    )
    
    if result.matched_count == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Note with ID {note_id} not found"
        )
        
    updated_note = await collection.find_one({"_id": ObjectId(note_id)})
    return updated_note

async def delete_note(note_id: str):
    collection = get_collection()
    
    if not ObjectId.is_valid(note_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid note ID"
        )
        
    result = await collection.delete_one({"_id": ObjectId(note_id)})
    if result.deleted_count == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Note with ID {note_id} not found"
        )
    return {"message": "Note deleted successfully!"}
