export class Utils {
  static CalculateOffset(page: number): { offset: number; limit: number } {
    const offset = page && Array.from({ length: page * 20 - 20 }).length;

    const limit = 20;

    return { offset, limit };
  }
  static GeneratePaginationUrls(offset: number, limit: number) {
    const basePath = `${import.meta.env.VITE_API_URL}pokemon`;

    const next = `${basePath}?offset=${
      offset && limit && offset + limit
    }&limit=${limit}`;
    const previous =
      offset && limit && offset - limit >= 0
        ? `${basePath}?offset=${offset - limit}&limit=${limit}`
        : null;

    return { next, previous };
  }
}
