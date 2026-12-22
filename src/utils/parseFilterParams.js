const contactTypes = ['work', 'home', 'personal'];

export const parseFilterParams = (query) => {
  const { type, isFavourite } = query;
  const filter = {};

  if (contactTypes.includes(type)) {
    filter.contactType = type;
  }

  if (isFavourite === 'true') filter.isFavourite = true;
  if (isFavourite === 'false') filter.isFavourite = false;

  return filter;
};
