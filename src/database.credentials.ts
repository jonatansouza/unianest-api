const URI =
  process.env.COMPUTERNAME === 'DESKTOP-P47753J'
    ? 'mongodb://localhost/'
    : 'mongodb+srv://unianest-api:R9rULPZRhb7a3aGU@unianestcluster.zkmei1j.mongodb.net/?retryWrites=true&w=majority';
export const DATABASE_CONNECTION = {
  URI,
  parameters: {
    dbName: 'unianest-db',
  },
};
