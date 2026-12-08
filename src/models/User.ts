import mongoose, { Schema, Document, Model } from "mongoose";

// User model — stores studio owner account details and hashed credentials.
export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  studioName?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    studioName: {
      type: String,
      trim: true,
      default: "Studio Workspace",
    },
  },
  { timestamps: true }
);

const User: Model<IUser> =
  (mongoose.models.User as Model<IUser>) ||
  mongoose.model<IUser>("User", UserSchema);

export default User;
