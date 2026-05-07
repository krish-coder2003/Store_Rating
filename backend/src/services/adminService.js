const bcrypt = require('bcryptjs');
const prisma = require('../utils/prisma');

class AdminService {
  async addStore(data) {
    const { name, email, address } = data;
    const existingStore = await prisma.store.findUnique({ where: { email } });
    if (existingStore) {
      throw new Error('Store already exists with this email');
    }
    return await prisma.store.create({
      data: { name, email, address }
    });
  }

  async addUser(data) {
    const { name, email, password, address, role } = data;
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new Error('User already exists');
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    return await prisma.user.create({
      data: { name, email, password: hashedPassword, address, role }
    });
  }

  async getStats() {
    const [totalUsers, totalStores, totalRatings] = await Promise.all([
      prisma.user.count(),
      prisma.store.count(),
      prisma.rating.count()
    ]);
    return { totalUsers, totalStores, totalRatings };
  }

  async listUsers(query) {
    const { search, role, sortBy, order = 'asc' } = query;
    const users = await prisma.user.findMany({
      where: {
        AND: [
          role ? { role } : {},
          search ? {
            OR: [
              { name: { contains: search, mode: 'insensitive' } },
              { email: { contains: search, mode: 'insensitive' } },
              { address: { contains: search, mode: 'insensitive' } }
            ]
          } : {}
        ]
      },
      orderBy: sortBy ? { [sortBy]: order } : { createdAt: 'desc' },
      include: {
        stores: true,
        ratings: true
      }
    });

    return await Promise.all(users.map(async (user) => {
      let avgRating = 0;
      if (user.role === 'OWNER' && user.stores.length > 0) {
        const storeIds = user.stores.map(s => s.id);
        const ratings = await prisma.rating.aggregate({
          where: { storeId: { in: storeIds } },
          _avg: { score: true }
        });
        avgRating = ratings._avg.score || 0;
      }
      const { password, ...userWithoutPassword } = user;
      return { ...userWithoutPassword, avgRating };
    }));
  }

  async listStores(query) {
    const { search, sortBy, order = 'asc' } = query;
    const stores = await prisma.store.findMany({
      where: {
        OR: [
          { name: { contains: search || '', mode: 'insensitive' } },
          { email: { contains: search || '', mode: 'insensitive' } },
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
      return { ...store, avgRating: avg };
    });
  }
}

module.exports = new AdminService();
