import { Router } from "express";
import * as ns from "./note.service.js"
import { auth } from "../../common/middleware/auth.js";

let noteRouter = Router()

noteRouter.post("/", auth , ns.createnote)
noteRouter.patch("/:noteId", auth, ns.updateNote)
noteRouter.put("/replace/:noteId", auth, ns.replaceNote)
noteRouter.delete("/:noteId", auth, ns.deleteNote)
noteRouter.patch("/all", auth, ns.updateAllTitles)
noteRouter.get("/paginate-sort", auth, ns.paginateNotes)
export default noteRouter