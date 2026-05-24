import bcrypt from "bcryptjs";
import { authRepository } from "./auth.repository";
import { ApiError } from "../../utils/ApiError";
import { signAccess, signRefresh, verifyRefresh } from "../../utils/jwt";
import type { LoginDto, RegisterDto } from "./auth.dto";

async function issueTokens(userId: string, role: string) {
  const accessToken = signAccess({ sub: userId, role });
  const refreshToken = signRefresh({ sub: userId, role });
  const hash = await bcrypt.hash(refreshToken, 10);
  await authRepository.updateRefreshHash(userId, hash);
  return { accessToken, refreshToken };
}

export const authService = {
  async register(dto: RegisterDto) {
    const existing = await authRepository.findByEmail(dto.email);
    if (existing) throw ApiError.conflict("Email already in use");
    const user = await authRepository.create({ ...dto, role: "user" });
    const tokens = await issueTokens(String(user._id), user.role);
    return { user: { id: user._id, name: user.name, email: user.email, role: user.role }, ...tokens };
  },

  async login(dto: LoginDto) {
    const user = await authRepository.findByEmail(dto.email);
    if (!user || !user.isActive) throw ApiError.unauthorized("Invalid credentials");
    const ok = await user.comparePassword(dto.password);
    if (!ok) throw ApiError.unauthorized("Invalid credentials");
    const tokens = await issueTokens(String(user._id), user.role);
    return { user: { id: user._id, name: user.name, email: user.email, role: user.role }, ...tokens };
  },

  async refresh(refreshToken: string) {
    let payload;
    try { payload = verifyRefresh(refreshToken); }
    catch { throw ApiError.unauthorized("Invalid refresh token"); }
    const u = await authRepository.findById(payload.sub);
    if (!u || !u.refreshTokenHash) throw ApiError.unauthorized("Session expired");
    const match = await bcrypt.compare(refreshToken, u.refreshTokenHash);
    if (!match) throw ApiError.unauthorized("Session expired");
    return issueTokens(String(u._id), u.role);
  },

  async logout(userId: string) {
    await authRepository.updateRefreshHash(userId, null);
  },
};