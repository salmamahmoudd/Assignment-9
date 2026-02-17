import { notesModel } from "../../db/model/notes.model.js"

export let createnote = async(req ,res , next)=>{
    let { title , content } = req.body
    let { _id : userId } = req.user
    let note = await notesModel.create({
        title , userId , content
    })
    res.status(200).json({
        msg : "done",
        note
    })
}
export let updateNote = async (req, res, next) => {

    let { noteId } = req.params;

    let note = await notesModel.findOneAndUpdate(
        { _id: noteId, userId: req.user._id },
        req.body,
        { new: true }
    );

    if (!note) {
        return next(new Error("Note not found or not authorized"));
    }

    res.status(200).json({
        msg: "Updated successfully",
        note
    });
};
export let replaceNote = async (req, res, next) => {

    let { noteId } = req.params;

    let note = await notesModel.findOneAndReplace(
        { _id: noteId, userId: req.user._id },
        {
            title: req.body.title,
            content: req.body.content,
            userId: req.user._id
        },
        { new: true }
    );

    if (!note) {
        return next(new Error("Note not found or not authorized"));
    }

    res.status(200).json({
        msg: "Replaced successfully",
        note
    });
};
export let updateAllTitles = async (req, res) => {

    let { title } = req.body;

    await notesModel.updateMany(
        { userId: req.user._id },
        { title }
    );

    res.status(200).json({
        msg: "All titles updated"
    });
};
export let deleteNote = async (req, res, next) => {

    let { noteId } = req.params;

    let note = await notesModel.findOneAndDelete(
        { _id: noteId, userId: req.user._id }
    );

    if (!note) {
        return next(new Error("Note not found or not authorized"));
    }

    res.status(200).json({
        msg: "Deleted successfully",
        note
    });
};

export let paginateNotes = async (req, res) => {

    let page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 5;

    let notes = await notesModel.find({ userId: req.user._id })
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);

    res.status(200).json({
        page,
        limit,
        notes
    });
};

