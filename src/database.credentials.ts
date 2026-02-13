

const URI = process.env.MONGODB_URI;

export const DATABASE_CONNECTION = {
  URI,
  parameters: {
    dbName: process.env.MONGODB_DB_NAME,
  },
};
