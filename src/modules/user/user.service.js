import { users } from "../../DB/model/index.js";
import { Logs } from "../../DB/model/Logs.model.js";

export const profile = (id) => {
  const user = users.find((ele) => ele.id == id);
  return user;
};

export const insertLog = async (logData) => {
  const log = await Logs.create(logData);
  return log;
};
