import { User, type IUser } from "./auth.model";

export const authRepository = {
  findByEmail: (email: string) => User.findOne({ email }).select("+password +refreshTokenHash"),
  findById: (id: string) => User.findById(id).select("+refreshTokenHash"),
  create: (data: Partial<IUser>) => User.create(data),
  updateRefreshHash: (id: string, hash: string | null) =>
    User.findByIdAndUpdate(id, { refreshTokenHash: hash }, { new: true }),
};