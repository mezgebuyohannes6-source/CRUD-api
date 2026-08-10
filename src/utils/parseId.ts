import { AppError } from "../errors/AppError";

export const parseId = (rawId: string | string[] | undefined): number => {
  if (typeof rawId !== 'string') {
    throw new AppError("Invalid task id", 400);
  }
  const id = Number(rawId);
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new AppError("Invalid task id", 400);
  }
  return id;
};