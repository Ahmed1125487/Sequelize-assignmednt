import { User } from "../../DB/model/index.js";


//A1: Create a new user (build & save), make sure the email doesn't exist before
export const signup = async (inputs) => {
  const { name, email, password, role } = inputs;

  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    throw new Error("Email already exists.", { cause: { status: 400 } });
  }

  const user = User.build({ name, email, password, role });
  await user.save();

  return user;
};

//A2: Create or update a user based on PK, using skip validation option
export const createOrUpdate = async (id, inputs) => {
  const { name, email, password, role } = inputs;
  let user = await User.findByPk(id);

  if (user) {
    user.set({ name, email, password, role });
    await user.save({ validate: false });
  } else {
    user = User.build({ id, name, email, password, role });
    await user.save({ validate: false });
  }

  return user;
};

//A3: Find a user by email
export const findByEmail = async (email) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new Error("no user found", { cause: { status: 404 } });
  }
  return user;
};

//A4: Get a user by PK, excluding the "role" field
export const findByIdExcludeRole = async (id) => {
  const user = await User.findByPk(id, { attributes: { exclude: ["role"] } });
  if (!user) {
    throw new Error("no user found", { cause: { status: 404 } });
  }
  return user;
};