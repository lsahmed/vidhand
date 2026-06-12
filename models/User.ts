import mongoose, {Schema, model, models} from "mongoose";
import bcrypt from "bcryptjs";

//Interface to make a new type for Schema<>
export interface IUser {
	email: string;
	password: string;
	_id?: mongoose.Types.ObjectId;
	createdAt?: Date;
	updatedAt?: Date;

}

// Defining a new model with type of the interface previously created
const userSchema = new Schema<IUser>(
	{
		email: {type: string, required: true, unique: true},
		password: {type: string, required: true},
	}, { timestamps: true }

);

userSchema.pre('save', async () => {
		if(this.isModified("password")){
				this.password = await bcrypt.hash(this.password, 8);
		}
		next();
});
