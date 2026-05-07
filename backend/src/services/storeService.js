const prisma = require('../utils/prisma');

class StoreService {
  async listStoresForUsers(userId, query) {
    const { search, sortBy, order = 'asc' } = query;
    const stores = await prisma.store.findMany({
      where: {
        OR: [
          { name: { contains: search || '', mode: 'insensitive' } },
          { address: { contains: search || '', mode: 'insensitive' } }
        ]
      },
      orderBy: sortBy ? { [sortBy]: order } : { createdAt: 'desc' },
      include: { ratings: true }
    });

    return stores.map(store => {
      const avg = store.ratings.length > 0 
        ? store.ratings.reduce((acc, r) => acc + r.score, 0) / store.ratings.length 
        : 0;
      
      const userRating = store.ratings.find(r => r.userId === userId);

      return {
        id: store.id,
        name: store.name,
        address: store.address,
        overallRating: avg,
        userSubmittedRating: userRating ? userRating.score : null
      };
    });
  }

  async submitRating(userId, storeId, score) {
    if (score < 1 || score > 5) {
      throw new Error('Rating must be between 1 and 5');
    }

    return await prisma.rating.upsert({
      where: { userId_storeId: { userId, storeId } },
      update: { score },
      create: { userId, storeId, score }
    });
  }
}

module.exports = new StoreService();
