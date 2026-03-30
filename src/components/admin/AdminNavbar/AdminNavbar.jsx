import { useState, useEffect } from 'react';
import './AdminNavbar.css';

function AdminNavbar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  useEffect(() => {
    // Get current path from URL
    const currentPath = window.location.pathname;
    setCurrentPath(currentPath);
  }, []);

  const [currentPath, setCurrentPath] = useState('');

  // Check if a path is active
  const isActive = (href) => {
    const currentPath = window.location.pathname;
    const currentQuery = new URLSearchParams(window.location.search);
    
    const hrefPath = new URL(href, window.location.origin).pathname;
    const hrefQuery = new URLSearchParams(new URL(href, window.location.origin).search);

    // Check if path matches
    if (hrefPath !== currentPath) {
      return false;
    }

    // Check if all query parameters match
    for (let [key, value] of hrefQuery) {
      if (currentQuery.get(key) !== value) {
        return false;
      }
    }

    return true;
  };

  // Check if any of the provided hrefs are active
  const isAnyActive = (hrefs) => {
    return hrefs.some(href => isActive(href));
  };

  const handleDropdownClick = (dropdownName, e) => {
    e.preventDefault();
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
  };

  const handleSubmenuClick = (submenuName, e) => {
    e.preventDefault();
    setOpenSubmenu(openSubmenu === submenuName ? null : submenuName);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search.php?query=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <nav className="navbar">
      <div className="logo-container">
        <img src="/rmnhs-website/admin/admin-navbar/rectologo.png" alt="RMNHS Logo" className="logo-img" />
        <span className="logo-text">RMNHS</span>
      </div>

      <div className="search-container">
        <input 
          type="text" 
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" onClick={handleSearchSubmit}>
          <i className="fa fa-search"></i>
        </button>
      </div>

      <ul className="nav-links">
        <li>
          <a 
            href="/rmnhs-website/admin/home.php" 
            className={isActive('/rmnhs-website/admin/home.php') ? 'active' : ''}
          >
            Home
          </a>
        </li>

        <li className={`dropdown ${openDropdown === 'about' ? 'open' : ''}`}>
          <a 
            href="#" 
            onClick={(e) => handleDropdownClick('about', e)}
            className={isAnyActive([
              '/rmnhs-website/admin/organization/structure.php',
              '/rmnhs-website/admin/recognized-structure/recognized.php'
            ]) ? 'active' : ''}
          >
            About <i className="arrow down"></i>
          </a>
          <ul className="dropdown-menu">
            <li className="dropdown-submenu">
              <a 
                href="/rmnhs-website/admin/organization/structure.php" 
                className={isActive('/rmnhs-website/admin/organization/structure.php') ? 'active' : ''}
              >
                Organizational Structure
              </a>
            </li>
            <li>
              <a 
                href="/rmnhs-website/admin/recognized-structure/recognized.php" 
                className={isActive('/rmnhs-website/admin/recognized-structure/recognized.php') ? 'active' : ''}
              >
                Recognized Structure
              </a>
            </li>
          </ul>
        </li>

        <li className={`dropdown ${openDropdown === 'resources' ? 'open' : ''}`}>
          <a 
            href="#" 
            onClick={(e) => handleDropdownClick('resources', e)}
            className={isAnyActive([
              '/rmnhs-website/admin/memorandum/school-memo.php',
              '/rmnhs-website/admin/memorandum/division-memo.php',
              '/rmnhs-website/admin/memorandum/deped-memo.php',
              '/rmnhs-website/admin/memorandum/deped-order.php',
              '/rmnhs-website/admin/learning-materials/grade-level.php'
            ]) ? 'active' : ''}
          >
            Resources <i className="arrow down"></i>
          </a>
          <ul className="dropdown-menu">
            <li>
              <a 
                href="/rmnhs-website/admin/memorandum/school-memo.php" 
                className={isActive('/rmnhs-website/admin/memorandum/school-memo.php') ? 'active' : ''}
              >
                School Memorandum
              </a>
            </li>
            <li>
              <a 
                href="/rmnhs-website/admin/memorandum/division-memo.php" 
                className={isActive('/rmnhs-website/admin/memorandum/division-memo.php') ? 'active' : ''}
              >
                Division Memorandum
              </a>
            </li>
            <li>
              <a 
                href="/rmnhs-website/admin/memorandum/deped-memo.php" 
                className={isActive('/rmnhs-website/admin/memorandum/deped-memo.php') ? 'active' : ''}
              >
                DepEd Memorandum
              </a>
            </li>
            <li>
              <a 
                href="/rmnhs-website/admin/memorandum/deped-order.php" 
                className={isActive('/rmnhs-website/admin/memorandum/deped-order.php') ? 'active' : ''}
              >
                DepEd Order
              </a>
            </li>
            <li>
              <a 
                href="/rmnhs-website/admin/learning-materials/grade-level.php" 
                className={isActive('/rmnhs-website/admin/learning-materials/grade-level.php') ? 'active' : ''}
              >
                Learning Materials
              </a>
            </li>
          </ul>
        </li>

        <li className={`dropdown ${openDropdown === 'transparency' ? 'open' : ''}`}>
          <a 
            href="#" 
            onClick={(e) => handleDropdownClick('transparency', e)}
            className={isAnyActive([
              '/rmnhs-website/admin/transparency/transparency.php?type=APP',
              '/rmnhs-website/admin/transparency/transparency.php?type=AWARD_OF_CONTRACTS',
              '/rmnhs-website/admin/transparency/transparency.php?type=BAC',
              '/rmnhs-website/admin/transparency/transparency.php?type=BID_BULLETIN',
              '/rmnhs-website/admin/transparency/transparency.php?type=INVITATION_TO_BID',
              '/rmnhs-website/admin/transparency/transparency.php?type=PHILGEPS',
              '/rmnhs-website/admin/transparency/transparency.php?type=PROCUREMENT_REPORTS',
              '/rmnhs-website/admin/transparency/transparency.php?type=SPTA',
              '/rmnhs-website/admin/transparency/transparency.php?type=SSLG',
              '/rmnhs-website/admin/transparency/transparency.php?type=BSP',
              '/rmnhs-website/admin/transparency/transparency.php?type=GSP',
              '/rmnhs-website/admin/transparency/transparency.php?type=TR',
              '/rmnhs-website/admin/transparency/transparency.php?type=MOOE',
              '/rmnhs-website/admin/transparency/transparency.php?type=REDCROSS'
            ]) ? 'active' : ''}
          >
            Transparency <i className="arrow down"></i>
          </a>
          <ul className="dropdown-menu">
            <li className={`dropdown-submenu ${openSubmenu === 'procurement' ? 'open' : ''}`}>
              <span 
                className="submenu-header"
                onClick={(e) => handleSubmenuClick('procurement', e)}
              >
                Procurement Bulletin <i className="arrow down"></i>
              </span>
              <ul className="dropdown-submenu-list">
                <li>
                  <a 
                    href="/rmnhs-website/admin/transparency/transparency.php?type=APP" 
                    className={isActive('/rmnhs-website/admin/transparency/transparency.php?type=APP') ? 'active' : ''}
                  >
                    APP
                  </a>
                </li>
                <li>
                  <a 
                    href="/rmnhs-website/admin/transparency/transparency.php?type=AWARD_OF_CONTRACTS" 
                    className={isActive('/rmnhs-website/admin/transparency/transparency.php?type=AWARD_OF_CONTRACTS') ? 'active' : ''}
                  >
                    Award of Contracts
                  </a>
                </li>
                <li>
                  <a 
                    href="/rmnhs-website/admin/transparency/transparency.php?type=BAC" 
                    className={isActive('/rmnhs-website/admin/transparency/transparency.php?type=BAC') ? 'active' : ''}
                  >
                    Bid and Awards Committee
                  </a>
                </li>
                <li>
                  <a 
                    href="/rmnhs-website/admin/transparency/transparency.php?type=BID_BULLETIN" 
                    className={isActive('/rmnhs-website/admin/transparency/transparency.php?type=BID_BULLETIN') ? 'active' : ''}
                  >
                    Bid Bulletin
                  </a>
                </li>
                <li>
                  <a 
                    href="/rmnhs-website/admin/transparency/transparency.php?type=INVITATION_TO_BID" 
                    className={isActive('/rmnhs-website/admin/transparency/transparency.php?type=INVITATION_TO_BID') ? 'active' : ''}
                  >
                    Invitation to Bid
                  </a>
                </li>
                <li>
                  <a 
                    href="/rmnhs-website/admin/transparency/transparency.php?type=PHILGEPS" 
                    className={isActive('/rmnhs-website/admin/transparency/transparency.php?type=PHILGEPS') ? 'active' : ''}
                  >
                    PhilGEPS
                  </a>
                </li>
                <li>
                  <a 
                    href="/rmnhs-website/admin/transparency/transparency.php?type=PROCUREMENT_REPORTS" 
                    className={isActive('/rmnhs-website/admin/transparency/transparency.php?type=PROCUREMENT_REPORTS') ? 'active' : ''}
                  >
                    Procurement Reports
                  </a>
                </li>
              </ul>
            </li>
            <li>
              <a 
                href="/rmnhs-website/admin/transparency/transparency.php?type=SPTA" 
                className={isActive('/rmnhs-website/admin/transparency/transparency.php?type=SPTA') ? 'active' : ''}
              >
                SPTA
              </a>
            </li>
            <li>
              <a 
                href="/rmnhs-website/admin/transparency/transparency.php?type=SSLG" 
                className={isActive('/rmnhs-website/admin/transparency/transparency.php?type=SSLG') ? 'active' : ''}
              >
                SSLG
              </a>
            </li>
            <li>
              <a 
                href="/rmnhs-website/admin/transparency/transparency.php?type=BSP" 
                className={isActive('/rmnhs-website/admin/transparency/transparency.php?type=BSP') ? 'active' : ''}
              >
                BSP
              </a>
            </li>
            <li>
              <a 
                href="/rmnhs-website/admin/transparency/transparency.php?type=GSP" 
                className={isActive('/rmnhs-website/admin/transparency/transparency.php?type=GSP') ? 'active' : ''}
              >
                GSP
              </a>
            </li>
            <li>
              <a 
                href="/rmnhs-website/admin/transparency/transparency.php?type=TR" 
                className={isActive('/rmnhs-website/admin/transparency/transparency.php?type=TR') ? 'active' : ''}
              >
                TR
              </a>
            </li>
            <li>
              <a 
                href="/rmnhs-website/admin/transparency/transparency.php?type=MOOE" 
                className={isActive('/rmnhs-website/admin/transparency/transparency.php?type=MOOE') ? 'active' : ''}
              >
                MOOE
              </a>
            </li>
            <li>
              <a 
                href="/rmnhs-website/admin/transparency/transparency.php?type=REDCROSS" 
                className={isActive('/rmnhs-website/admin/transparency/transparency.php?type=REDCROSS') ? 'active' : ''}
              >
                Red Cross
              </a>
            </li>
          </ul>
        </li>

        <li>
          <a 
            href="/rmnhs-website/admin/research/research.php" 
            className={isActive('/rmnhs-website/admin/research/research.php') ? 'active' : ''}
          >
            Research
          </a>
        </li>

        <li className="logout-item">
          <a href="/rmnhs-website/index.php" title="Logout">
            <i className="fa fa-sign-out"></i>
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default AdminNavbar;
