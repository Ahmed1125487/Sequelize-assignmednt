import { DataTypes } from "sequelize";
import { sequelize } from "../connection.db.js";

function checkNameLength(user) {
  if (!user.name || user.name.length <= 2) {
    throw new Error("name must be longer than 2 characters", { cause: { status: 400 } });
  }
}

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        checkPasswordLength(value) {
          if (!value || value.length <= 6) {
            throw new Error("password must be longer than 6 characters");
          }
        },
      },
    },
    role: {
      type: DataTypes.ENUM("user", "admin"),
      defaultValue: "user",
    },
  },
  {
    tableName: "Users",
    hooks: {
      beforeCreate: checkNameLength,
    },
  }
);

export default User;