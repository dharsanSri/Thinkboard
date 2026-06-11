from fastapi import APIRouter, status
from typing import List
from src.models.note import NoteResponse, NoteCreate, NoteUpdate
from src.controllers import notes_controller

router = APIRouter()

@router.get("/", response_model=List[NoteResponse])
async def get_notes():
    return await notes_controller.get_all_notes()

@router.post("/", response_model=NoteResponse, status_code=status.HTTP_201_CREATED)
async def create_new_note(note: NoteCreate):
    return await notes_controller.create_note(note)

@router.put("/{id}", response_model=NoteResponse)
async def update_existing_note(id: str, note: NoteUpdate):
    return await notes_controller.update_note(id, note)

@router.delete("/{id}")
async def delete_existing_note(id: str):
    return await notes_controller.delete_note(id)
