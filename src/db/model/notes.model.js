import { Schema , model , Types } from "mongoose";

let noteSchema = new Schema({
    title:{
        type : String,
        required :true,
        validate:{
            validator:(value)=>{
                return value.toUpperCase() !== value
            },
            message : "Title must be in uppercase"
        }
    },
    content:{
        type:String,
        required:true,
    },
    userId:{
        type:Types.ObjectId,
        ref:"user",
        required:true
    }
},
{
    timestamps:true
});

noteSchema.pre("save", function(){
    if(this.isModified){

    }
})

export let notesModel = model("note", noteSchema)