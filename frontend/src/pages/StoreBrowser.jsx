import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Search, Star, MapPin, Loader2, StarHalf } from 'lucide-react';

const StoreBrowser = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [ratingLoading, setRatingLoading] = useState(null);

  const fetchStores = async () => {
    try {
      const res = await api.get('/user/stores', { params: { search } });
      setStores(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, [search]);

  const handleRate = async (storeId, score) => {
    setRatingLoading(storeId);
    try {
      await api.post('/user/rate', { storeId, score });
      fetchStores();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit rating');
    } finally {
      setRatingLoading(null);
    }
  };

  const StarRatingInput = ({ currentRating, onRate, disabled }) => {
    const [hover, setHover] = useState(0);
    return (
      <div style={{ display: 'flex', gap: '4px' }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            disabled={disabled}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            onClick={() => onRate(star)}
            style={{ background: 'none', padding: 0 }}
          >
            <Star 
              size={20} 
              fill={(hover || currentRating) >= star ? "#f59e0b" : "none"} 
              color={(hover || currentRating) >= star ? "#f59e0b" : "var(--text-muted)"}
              style={{ transition: 'all 0.2s' }}
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div>
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: '8px' }}>Explore Stores</h1>
        <p style={{ color: 'var(--text-muted)' }}>Find and rate your favorite stores</p>
      </div>

      <div className="glass-card" style={{ padding: '24px', marginBottom: '32px' }}>
        <div style={{ position: 'relative' }}>
          <Search style={{ position: 'absolute', left: '16px', top: '12px', color: 'var(--text-muted)' }} size={20} />
          <input 
            type="text" 
            placeholder="Search stores by name or address..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', paddingLeft: '48px' }}
          />
        </div>
      </div>

      {loading ? (
        <div style={{ padding: '60px', textAlign: 'center' }}>
          <Loader2 className="animate-spin" style={{ margin: '0 auto' }} size={40} color="var(--primary)" />
        </div>
      ) : (
        <div className="dashboard-grid">
          {stores.length === 0 ? (
            <p style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--text-muted)', padding: '40px' }}>No stores found matching your search.</p>
          ) : (
            stores.map(store => (
              <div key={store.id} className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{store.name}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(245, 158, 11, 0.1)', padding: '4px 8px', borderRadius: '8px', color: '#f59e0b' }}>
                    <Star size={16} fill="#f59e0b" />
                    <span style={{ fontWeight: 700 }}>{store.overallRating.toFixed(1)}</span>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '8px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <MapPin size={18} style={{ flexShrink: 0 }} />
                  <span>{store.address}</span>
                </div>

                <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                        {store.userSubmittedRating ? 'Your Rating' : 'Rate this store'}
                      </p>
                      <StarRatingInput 
                        currentRating={store.userSubmittedRating || 0} 
                        onRate={(score) => handleRate(store.id, score)}
                        disabled={ratingLoading === store.id}
                      />
                    </div>
                    {ratingLoading === store.id && <Loader2 className="animate-spin" size={16} color="var(--primary)" />}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default StoreBrowser;
