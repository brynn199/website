import { useState, useEffect } from 'react';
import './Navbar.css';

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [currentPath, setCurrentPath] = useState('');

  useEffect(() => {
    // Get current path from URL
    setCurrentPath(window.location.pathname);
    
    // Optional: Update on navigation
    const handleNavigation = () => {
      setCurrentPath(window.location.pathname);
    };
    
    window.addEventListener('popstate', handleNavigation);
    return () => window.removeEventListener('popstate', handleNavigation);
  }, []);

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

  const handleMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleDropdownClick = (dropdownName, e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
    }
  };

  const handleSubmenuClick = (submenuName, e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      setOpenSubmenu(openSubmenu === submenuName ? null : submenuName);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search.php?query=${encodeURIComponent(searchQuery)}`;
    }
  };

  const handleNavLinkClick = () => {
    if (window.innerWidth <= 768) {
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="logo-container">
        <img src="userimages/rectologo.png" alt="RMNHS Logo" className="logo-img" />
        <span className="logo-text">RMNHS</span>
      </div>

      <form onSubmit={handleSearchSubmit} className="search-container" style={{ display: mobileMenuOpen ? 'flex' : '' }}>
        <input 
          type="text" 
          name="query" 
          placeholder="Search" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit"><i className="fa fa-search"></i></button>
      </form>

      <button 
        className="menu-toggle" 
        type="button" 
        aria-label="Toggle navigation" 
        aria-expanded={mobileMenuOpen}
        onClick={handleMenuToggle}
      >
        <i className="fas fa-bars"></i>
      </button>

      <ul className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <li>
          <a 
            href="index.php" 
            className={isActive('index.php') ? 'active' : ''}
            onClick={handleNavLinkClick}
          >
            Home
          </a>
        </li>

        <li className={`dropdown ${openDropdown === 'about' ? 'mobile-open' : ''}`}>
          <a 
            href="#" 
            onClick={(e) => handleDropdownClick('about', e)}
            className={isAnyActive(['department.php', 'recognized-structure.php', 'history.php', 'mvc.php']) ? 'active' : ''}
          >
            About <i className="arrow down"></i>
          </a>
          <ul className="dropdown-menu">
            <li>
              <a 
                href="department.php" 
                className={isActive('department.php') ? 'active' : ''}
                onClick={handleNavLinkClick}
              >
                Organizational Structure
              </a>
            </li>
            <li>
              <a 
                href="recognized-structure.php" 
                className={isActive('recognized-structure.php') ? 'active' : ''}
                onClick={handleNavLinkClick}
              >
                Recognized Organization
              </a>
            </li>
            <li>
              <a 
                href="history.php" 
                className={isActive('history.php') ? 'active' : ''}
                onClick={handleNavLinkClick}
              >
                History Profile
              </a>
            </li>
            <li>
              <a 
                href="mvc.php" 
                className={isActive('mvc.php') ? 'active' : ''}
                onClick={handleNavLinkClick}
              >
                VMC
              </a>
            </li>
          </ul>
        </li>

        <li className={`dropdown ${openDropdown === 'resources' ? 'mobile-open' : ''}`}>
          <a 
            href="#" 
            onClick={(e) => handleDropdownClick('resources', e)}
            className={isAnyActive([
              'usermemo.php?type=School',
              'usermemo.php?type=Division',
              'usermemo.php?type=deped',
              'usermemo.php?type=depedorder',
              'learning-materials.php?grade=7',
              'learning-materials.php?grade=8',
              'learning-materials.php?grade=9',
              'learning-materials.php?grade=10',
              'learning-materials.php?grade=11',
              'learning-materials.php?grade=12'
            ]) ? 'active' : ''}
          >
            Resources <i className="arrow down"></i>
          </a>
          <ul className="dropdown-menu">
            <li>
              <a 
                href="usermemo.php?type=School" 
                className={isActive('usermemo.php?type=School') ? 'active' : ''}
                onClick={handleNavLinkClick}
              >
                School Memorandum
              </a>
            </li>
            <li>
              <a 
                href="usermemo.php?type=Division" 
                className={isActive('usermemo.php?type=Division') ? 'active' : ''}
                onClick={handleNavLinkClick}
              >
                Division Memorandum
              </a>
            </li>
            <li>
              <a 
                href="usermemo.php?type=deped" 
                className={isActive('usermemo.php?type=deped') ? 'active' : ''}
                onClick={handleNavLinkClick}
              >
                DepEd Memorandum
              </a>
            </li>
            <li>
              <a 
                href="usermemo.php?type=depedorder" 
                className={isActive('usermemo.php?type=depedorder') ? 'active' : ''}
                onClick={handleNavLinkClick}
              >
                DepEd Order
              </a>
            </li>
            <li className={`dropdown-submenu ${openSubmenu === 'learning' ? 'mobile-open' : ''}`}>
              <a 
                href="#" 
                onClick={(e) => handleSubmenuClick('learning', e)}
                className={isAnyActive([
                  'learning-materials.php?grade=7',
                  'learning-materials.php?grade=8',
                  'learning-materials.php?grade=9',
                  'learning-materials.php?grade=10',
                  'learning-materials.php?grade=11',
                  'learning-materials.php?grade=12'
                ]) ? 'active' : ''}
              >
                Learning Materials <i className="arrow down"></i>
              </a>
              <ul className="dropdown-submenu-list">
                <li>
                  <a 
                    href="learning-materials.php?grade=7" 
                    className={isActive('learning-materials.php?grade=7') ? 'active' : ''}
                    onClick={handleNavLinkClick}
                  >
                    Grade 7
                  </a>
                </li>
                <li>
                  <a 
                    href="learning-materials.php?grade=8" 
                    className={isActive('learning-materials.php?grade=8') ? 'active' : ''}
                    onClick={handleNavLinkClick}
                  >
                    Grade 8
                  </a>
                </li>
                <li>
                  <a 
                    href="learning-materials.php?grade=9" 
                    className={isActive('learning-materials.php?grade=9') ? 'active' : ''}
                    onClick={handleNavLinkClick}
                  >
                    Grade 9
                  </a>
                </li>
                <li>
                  <a 
                    href="learning-materials.php?grade=10" 
                    className={isActive('learning-materials.php?grade=10') ? 'active' : ''}
                    onClick={handleNavLinkClick}
                  >
                    Grade 10
                  </a>
                </li>
                <li>
                  <a 
                    href="learning-materials.php?grade=11" 
                    className={isActive('learning-materials.php?grade=11') ? 'active' : ''}
                    onClick={handleNavLinkClick}
                  >
                    Grade 11
                  </a>
                </li>
                <li>
                  <a 
                    href="learning-materials.php?grade=12" 
                    className={isActive('learning-materials.php?grade=12') ? 'active' : ''}
                    onClick={handleNavLinkClick}
                  >
                    Grade 12
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </li>

        <li className={`dropdown ${openDropdown === 'transparency' ? 'mobile-open' : ''}`}>
          <a 
            href="#" 
            onClick={(e) => handleDropdownClick('transparency', e)}
            className={isAnyActive([
              'transparency-info.php',
              'transparency.php?type=SPTA',
              'transparency.php?type=SSLG',
              'transparency.php?type=BSP',
              'transparency.php?type=GSP',
              'transparency.php?type=TR',
              'transparency.php?type=MOOE',
              'transparency.php?type=REDCROSS',
              'transparency.php?type=PROCUREMENT_BULLETIN',
              'transparency.php?type=APP',
              'transparency.php?type=AWARD_OF_CONTRACTS',
              'transparency.php?type=BAC',
              'transparency.php?type=BID_BULLETIN',
              'transparency.php?type=INVITATION_TO_BID',
              'transparency.php?type=PHILGEPS',
              'transparency.php?type=PROCUREMENT_REPORTS',
              'procurement.php'
            ]) ? 'active' : ''}
          >
            Transparency <i className="arrow down"></i>
          </a>
          <ul className="dropdown-menu">
            <li>
              <a 
                href="transparency-info.php" 
                className={isActive('transparency-info.php') ? 'active' : ''}
                onClick={handleNavLinkClick}
              >
                Transparency Information
              </a>
            </li>
            <li className={`dropdown-submenu ${openSubmenu === 'procurement' ? 'mobile-open' : ''}`}>
              <a 
                href="#" 
                onClick={(e) => handleSubmenuClick('procurement', e)}
                className={isAnyActive([
                  'transparency.php?type=PROCUREMENT_BULLETIN',
                  'transparency.php?type=APP',
                  'transparency.php?type=AWARD_OF_CONTRACTS',
                  'transparency.php?type=BAC',
                  'transparency.php?type=BID_BULLETIN',
                  'transparency.php?type=INVITATION_TO_BID',
                  'transparency.php?type=PHILGEPS',
                  'transparency.php?type=PROCUREMENT_REPORTS',
                  'procurement.php'
                ]) ? 'active' : ''}
              >
                Procurement Bulletin <i className="arrow down"></i>
              </a>
              <ul className="dropdown-submenu-list">
                <li>
                  <a 
                    href="transparency.php?type=APP" 
                    className={isActive('transparency.php?type=APP') ? 'active' : ''}
                    onClick={handleNavLinkClick}
                  >
                    APP
                  </a>
                </li>
                <li>
                  <a 
                    href="transparency.php?type=AWARD_OF_CONTRACTS" 
                    className={isActive('transparency.php?type=AWARD_OF_CONTRACTS') ? 'active' : ''}
                    onClick={handleNavLinkClick}
                  >
                    Award of Contracts
                  </a>
                </li>
                <li>
                  <a 
                    href="transparency.php?type=BAC" 
                    className={isActive('transparency.php?type=BAC') ? 'active' : ''}
                    onClick={handleNavLinkClick}
                  >
                    Bid and Awards Committee
                  </a>
                </li>
                <li>
                  <a 
                    href="transparency.php?type=BID_BULLETIN" 
                    className={isActive('transparency.php?type=BID_BULLETIN') ? 'active' : ''}
                    onClick={handleNavLinkClick}
                  >
                    Bid Bulletin
                  </a>
                </li>
                <li>
                  <a 
                    href="transparency.php?type=INVITATION_TO_BID" 
                    className={isActive('transparency.php?type=INVITATION_TO_BID') ? 'active' : ''}
                    onClick={handleNavLinkClick}
                  >
                    Invitation to Bid
                  </a>
                </li>
                <li>
                  <a 
                    href="transparency.php?type=PHILGEPS" 
                    className={isActive('transparency.php?type=PHILGEPS') ? 'active' : ''}
                    onClick={handleNavLinkClick}
                  >
                    PhilGEPS
                  </a>
                </li>
                <li>
                  <a 
                    href="transparency.php?type=PROCUREMENT_REPORTS" 
                    className={isActive('transparency.php?type=PROCUREMENT_REPORTS') ? 'active' : ''}
                    onClick={handleNavLinkClick}
                  >
                    Procurement Reports
                  </a>
                </li>
              </ul>
            </li>
            <li>
              <a 
                href="transparency.php?type=SPTA" 
                className={isActive('transparency.php?type=SPTA') ? 'active' : ''}
                onClick={handleNavLinkClick}
              >
                SPTA
              </a>
            </li>
            <li>
              <a 
                href="transparency.php?type=SSLG" 
                className={isActive('transparency.php?type=SSLG') ? 'active' : ''}
                onClick={handleNavLinkClick}
              >
                SSLG
              </a>
            </li>
            <li>
              <a 
                href="transparency.php?type=BSP" 
                className={isActive('transparency.php?type=BSP') ? 'active' : ''}
                onClick={handleNavLinkClick}
              >
                BSP
              </a>
            </li>
            <li>
              <a 
                href="transparency.php?type=GSP" 
                className={isActive('transparency.php?type=GSP') ? 'active' : ''}
                onClick={handleNavLinkClick}
              >
                GSP
              </a>
            </li>
            <li>
              <a 
                href="transparency.php?type=TR" 
                className={isActive('transparency.php?type=TR') ? 'active' : ''}
                onClick={handleNavLinkClick}
              >
                TR
              </a>
            </li>
            <li>
              <a 
                href="transparency.php?type=MOOE" 
                className={isActive('transparency.php?type=MOOE') ? 'active' : ''}
                onClick={handleNavLinkClick}
              >
                MOOE
              </a>
            </li>
            <li>
              <a 
                href="transparency.php?type=REDCROSS" 
                className={isActive('transparency.php?type=REDCROSS') ? 'active' : ''}
                onClick={handleNavLinkClick}
              >
                Red Cross
              </a>
            </li>
          </ul>
        </li>

        <li>
          <a 
            href="research.php" 
            className={isActive('research.php') ? 'active' : ''}
            onClick={handleNavLinkClick}
          >
            Research
          </a>
        </li>
        <li>
          <a 
            href="location.php" 
            className={isActive('location.php') ? 'active' : ''}
            onClick={handleNavLinkClick}
          >
            Location
          </a>
        </li>
      </ul>

      <div className={`admin-icon-container ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <a href="admin/login.php" className="admin-icon-link" title="Admin Panel">
          <i className="fa fa-user-shield"></i>
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
