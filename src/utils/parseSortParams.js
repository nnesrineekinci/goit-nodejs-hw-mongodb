const sortFields = [
  '_id',
  'name',
  'phoneNumber',
  'email',
  'isFavourite',
  'contactType',
  'createdAt',
  'updatedAt',
];

export const parseSortParams = (query) => {
  const { sortBy, sortOrder } = query;

  return {
    sortBy: sortFields.includes(sortBy) ? sortBy : 'name',
    sortOrder: sortOrder === 'desc' ? 'desc' : 'asc',
  };
};
