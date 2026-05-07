const prisma = require('../utils/prisma');

class OwnerService {
  async getDashboard(ownerId) {
    const stores = await prisma.store.findMany({
      where: { ownerId },
      include: {
        ratings: {
          include: {
            user: {
              select: { name: true, email: true, address: true }
            }
          }
        }
      }
    });

    return stores.map(store => {
      const avg = store.ratings.length > 0 
        ? store.ratings.reduce((acc, r) => acc + r.score, 0) / store.ratings.length 
        : 0;
      
      return {
        id: store.id,
        name: store.name,
        averageRating: avg,
        ratings: store.ratings.map(r => ({
          userName: r.user.name,
          score: r.score,
          createdAt: r.createdAt
        }))
      };
    });
  }
}

module.exports = new OwnerService();
