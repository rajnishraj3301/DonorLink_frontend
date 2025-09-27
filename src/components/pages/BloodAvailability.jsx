import React, { useState, useEffect } from 'react';
import './BloodAvailability.css';
import { checkBloodAvailability } from '../../utils/api.js';
import { FaSearch, FaHospital, FaTint, FaMapMarkerAlt, FaFilter, FaSort, FaEye, FaPhone, FaClock, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';

const mockData = [
  { hospital: 'IGIMS, Patna', bloodGroup: 'A+', units: 12, location: 'Patna', urgency: 'normal', contact: '+91-9876543210', lastUpdated: '2 hours ago' },
  { hospital: 'S.S Hospital, Patna', bloodGroup: 'B+', units: 6, location: 'Patna', urgency: 'low', contact: '+91-9876543211', lastUpdated: '1 hour ago' },
  { hospital: 'PARAS HRMI HOSPITAL, Patna', bloodGroup: 'O-', units: 4, location: 'Patna', urgency: 'critical', contact: '+91-9876543212', lastUpdated: '30 mins ago' },
  { hospital: 'CNS Hospital, Patna', bloodGroup: 'A+', units: 8, location: 'Patna', urgency: 'normal', contact: '+91-9876543213', lastUpdated: '3 hours ago' },
  { hospital: 'S.S Hospital, Patna', bloodGroup: 'B-', units: 23, location: 'Patna', urgency: 'normal', contact: '+91-9876543214', lastUpdated: '1 hour ago' },
  { hospital: 'Shrinivas Hospital, Patna', bloodGroup: 'O+', units: 12, location: 'Patna', urgency: 'normal', contact: '+91-9876543215', lastUpdated: '4 hours ago' },
  { hospital: 'Apollo Hospital, Delhi', bloodGroup: 'AB+', units: 15, location: 'Delhi', urgency: 'normal', contact: '+91-9876543216', lastUpdated: '2 hours ago' },
  { hospital: 'Max Hospital, Mumbai', bloodGroup: 'O-', units: 3, location: 'Mumbai', urgency: 'critical', contact: '+91-9876543217', lastUpdated: '45 mins ago' }
];

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const locations = ['All Locations', 'Patna', 'Delhi', 'Mumbai', 'Chennai', 'Kolkata', 'Bangalore'];
const urgencyLevels = ['All', 'critical', 'low', 'normal'];

function BloodAvailability() {
  const [searchGroup, setSearchGroup] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [selectedUrgency, setSelectedUrgency] = useState('All');
  const [results, setResults] = useState(mockData);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'table'
  const [sortBy, setSortBy] = useState('hospital'); // 'hospital' | 'units' | 'urgency'
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    filterResults();
  }, [searchGroup, selectedLocation, selectedUrgency]);

  const filterResults = () => {
    let filtered = mockData;
    
    if (searchGroup && searchGroup !== '') {
      filtered = filtered.filter(item => 
        item.bloodGroup.toLowerCase().includes(searchGroup.toLowerCase())
      );
    }
    
    if (selectedLocation !== 'All Locations') {
      filtered = filtered.filter(item => item.location === selectedLocation);
    }
    
    if (selectedUrgency !== 'All') {
      filtered = filtered.filter(item => item.urgency === selectedUrgency);
    }
    
    // Sort results
    filtered.sort((a, b) => {
      if (sortBy === 'units') {
        return b.units - a.units;
      } else if (sortBy === 'urgency') {
        const urgencyOrder = { 'critical': 3, 'low': 2, 'normal': 1 };
        return urgencyOrder[b.urgency] - urgencyOrder[a.urgency];
      } else {
        return a.hospital.localeCompare(b.hospital);
      }
    });
    
    setResults(filtered);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Try API call first
      const data = await checkBloodAvailability({ bloodGroup: searchGroup });
      if (Array.isArray(data) && data.length > 0) {
        setResults(data);
      } else {
        // Fallback to filtered mock data
        filterResults();
      }
    } catch (err) {
      console.error('API call failed, using mock data:', err);
      filterResults();
    } finally {
      setLoading(false);
    }
  };

  const getUrgencyBadge = (urgency, units) => {
    if (urgency === 'critical' || units <= 5) {
      return (
        <span className="urgency-badge critical">
          <FaExclamationTriangle /> Critical
        </span>
      );
    } else if (urgency === 'low' || units <= 10) {
      return (
        <span className="urgency-badge low">
          <FaExclamationTriangle /> Low Stock
        </span>
      );
    } else {
      return (
        <span className="urgency-badge normal">
          <FaCheckCircle /> Available
        </span>
      );
    }
  };

  const renderCards = () => (
    <div className="results-grid">
      {results.map((item, index) => (
        <div className={`result-card ${isVisible ? 'animate-in' : ''}`} key={index} style={{ animationDelay: `${index * 0.1}s` }}>
          <div className="card-header">
            <div className="hospital-info">
              <h3 className="hospital-name">
                <FaHospital className="hospital-icon" />
                {item.hospital}
              </h3>
              <p className="hospital-location">
                <FaMapMarkerAlt className="location-icon" />
                {item.location}
              </p>
            </div>
            {getUrgencyBadge(item.urgency, item.units)}
          </div>
          
          <div className="card-body">
            <div className="blood-info">
              <div className="blood-group">
                <FaTint className="blood-icon" />
                <span className="blood-type">{item.bloodGroup}</span>
              </div>
              <div className="units-available">
                <span className="units-number">{item.units}</span>
                <span className="units-label">Units Available</span>
              </div>
            </div>
            
            <div className="card-meta">
              <div className="meta-item">
                <FaClock className="meta-icon" />
                <span>Updated {item.lastUpdated}</span>
              </div>
              <div className="meta-item">
                <FaPhone className="meta-icon" />
                <span>{item.contact}</span>
              </div>
            </div>
          </div>
          
          <div className="card-actions">
            <button className="contact-btn">
              <FaPhone /> Contact Now
            </button>
            <button className="view-btn">
              <FaEye /> View Details
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderTable = () => (
    <div className="results-table-wrapper">
      <table className="results-table">
        <thead>
          <tr>
            <th onClick={() => setSortBy('hospital')}>Hospital <FaSort /></th>
            <th onClick={() => setSortBy('units')}>Blood Group <FaSort /></th>
            <th>Units</th>
            <th>Location</th>
            <th>Status</th>
            <th>Contact</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {results.map((item, index) => (
            <tr key={index} className={`table-row ${isVisible ? 'animate-in' : ''}`} style={{ animationDelay: `${index * 0.05}s` }}>
              <td className="hospital-cell">
                <FaHospital className="table-icon" />
                {item.hospital}
              </td>
              <td className="blood-cell">
                <span className="blood-badge">{item.bloodGroup}</span>
              </td>
              <td className="units-cell">{item.units}</td>
              <td className="location-cell">{item.location}</td>
              <td className="status-cell">
                {getUrgencyBadge(item.urgency, item.units)}
              </td>
              <td className="contact-cell">{item.contact}</td>
              <td className="actions-cell">
                <button className="action-btn contact">Contact</button>
                <button className="action-btn view">View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="availability-container">
      <div className="availability-hero">
        <div className="hero-content">
          <h1 className="hero-title">
            <FaTint className="title-icon" />
            Blood Availability Checker
          </h1>
          <p className="hero-subtitle">
            Find blood units instantly across hospitals nationwide. Real-time availability updates.
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <span className="stat-number">500+</span>
            <span className="stat-label">Hospitals</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">50K+</span>
            <span className="stat-label">Units Available</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Live Updates</span>
          </div>
        </div>
      </div>

      <div className="search-section">
        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-row">
            <div className="search-group">
              <label htmlFor="bloodGroup">Blood Group</label>
              <div className="input-wrapper">
                <FaTint className="input-icon" />
                <select
                  id="bloodGroup"
                  value={searchGroup}
                  onChange={(e) => setSearchGroup(e.target.value)}
                  className="search-input"
                >
                  <option value="">Select Blood Group</option>
                  {bloodGroups.map(group => (
                    <option key={group} value={group}>{group}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="search-group">
              <label htmlFor="location">Location</label>
              <div className="input-wrapper">
                <FaMapMarkerAlt className="input-icon" />
                <select
                  id="location"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="search-input"
                >
                  {locations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="search-group">
              <label htmlFor="urgency">Urgency Level</label>
              <div className="input-wrapper">
                <FaFilter className="input-icon" />
                <select
                  id="urgency"
                  value={selectedUrgency}
                  onChange={(e) => setSelectedUrgency(e.target.value)}
                  className="search-input"
                >
                  {urgencyLevels.map(level => (
                    <option key={level} value={level}>
                      {level === 'All' ? 'All Levels' : level.charAt(0).toUpperCase() + level.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <button type="submit" className="search-btn" disabled={loading}>
              {loading ? (
                <div className="loading-spinner"></div>
              ) : (
                <>
                  <FaSearch /> Search
                </>
              )}
            </button>
          </div>
        </form>

        <div className="controls-row">
          <div className="view-controls">
            <button
              className={`view-toggle ${viewMode === 'cards' ? 'active' : ''}`}
              onClick={() => setViewMode('cards')}
            >
              Cards
            </button>
            <button
              className={`view-toggle ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => setViewMode('table')}
            >
              Table
            </button>
          </div>
          
          <div className="sort-controls">
            <label htmlFor="sortBy">Sort by:</label>
            <select
              id="sortBy"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="hospital">Hospital Name</option>
              <option value="units">Units Available</option>
              <option value="urgency">Urgency Level</option>
            </select>
          </div>
        </div>
      </div>

      <div className="results-section">
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner large"></div>
            <p>Searching blood availability...</p>
          </div>
        ) : results.length > 0 ? (
          <>
            <div className="results-header">
              <h2 className="results-title">
                Found {results.length} result{results.length !== 1 ? 's' : ''}
              </h2>
              <p className="results-subtitle">
                {searchGroup && `for blood group ${searchGroup}`}
                {selectedLocation !== 'All Locations' && ` in ${selectedLocation}`}
              </p>
            </div>
            
            {viewMode === 'cards' ? renderCards() : renderTable()}
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">
              <FaTint />
            </div>
            <h3 className="empty-title">No Blood Units Found</h3>
            <p className="empty-message">
              We couldn't find any blood units matching your criteria.
              Try adjusting your search filters or check back later.
            </p>
            <button className="retry-btn" onClick={handleSearch}>
              <FaSearch /> Search Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default BloodAvailability;
