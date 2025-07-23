import React, { useState, useEffect } from 'react';
import supabase from '../supabaseClient';
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from '../images/heroes.webp'
import noimage from'../images/noimage.jpg';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay,Navigation, Pagination } from 'swiper/modules';

function Home() {
  const [selectedCategoryTitle, setSelectedCategoryTitle] = useState('All');
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Create state to manage the value of the input
  const [inputYear, setinputYear] = useState('');

  // Handle input change and update state
  const handleInputYearChange = (event) => {
    setinputYear(event.target.value); // Update state with the current value of the input field
  };

  // Handle the button click and use the input value
  const handleFilterYear = () => {
    //console.log('Filtered by Year:', inputYear); // Log the input value or use it to filter data
    // Call the filterYear function (pass the input value to it)
    filterYear(inputYear); // Assuming filterYear is a function you want to use with the input value
  };
  

  // Create state to manage the value of the input
  const [inputName, setinputName] = useState('');

  // Handle input change and update state
  const handleInputNameChange = (event) => {
    setinputName(event.target.value); // Update state with the current value of the input field
  };

  // Handle the button click and use the input value
  const handleFilterName = () => {
    //console.log('Filtered by Year:', inputName); // Log the input value or use it to filter data
    // Call the filterYear function (pass the input value to it)
    filterName(inputName); // Assuming filterYear is a function you want to use with the input value
  };

  // Fungsi untuk mengambil data portfolio
  const fetchAndDisplayStudents = async (category = 'all') => {
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('students_portofolio')  
        .select('*')  // Select all columns
        // .order('category', { ascending: true })  // Primary sorting
        // .order('level', { ascending: true }) // Secondary sorting
        .order('name', { ascending: true })  // Third sorting
        .order('year', { ascending: true }); // Fourth sorting
        

      if (error) {
        throw new Error(error.message);
      }

      let filtered = data;
      if (category !== 'all') {
        filtered = data.filter(student => student.category === category);
      }

      setStudents(data);
      setFilteredStudents(filtered);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };


  // Fungsi untuk mengambil highlighted Projects
  const fetchAndDisplayHighlightedProject = async (highlighted = 'true') => {
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('students_portofolio')  
        .select('*')  // Select all columns
        .eq('highlighted', highlighted)
        .order('category', { ascending: true })  // Primary sorting
        .order('level', { ascending: true }) // Secondary sorting
        //.order('name', { ascending: true })  // Third sorting
        .order('year', { ascending: true }); // Fourth sorting

      if (error) {
        throw new Error(error.message);
      }

      let filtered = data;
      // if (category !== 'all') {
      //   filtered = data.filter(student => student.category === category);
      // }

      setStudents(data);
      setFilteredStudents(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

   // Fungsi untuk mengambil highlighted Projects
   const fetchAndDisplayFilteredByYear = async (year) => {
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('students_portofolio')  
        .select('*')  // Select all columns
        .eq('year', year)
        .order('category', { ascending: true })  // Primary sorting
        .order('level', { ascending: true }) // Secondary sorting
        .order('name', { ascending: true });  // Third sorting
        //.order('year', { ascending: true }); // Fourth sorting

      if (error) {
        throw new Error(error.message);
      }

      let filtered = data;
      // if (category !== 'all') {
      //   filtered = data.filter(student => student.category === category);
      // }

      setStudents(data);
      setFilteredStudents(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fungsi untuk mengambil highlighted Projects
  const fetchAndDisplayFilteredByName = async (name) => {
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('students_portofolio')  
        .select('*')  // Select all columns
        .eq('name', name)
        // .order('category', { ascending: true })  // Primary sorting
        // .order('level', { ascending: true }) // Secondary sorting
        // .order('name', { ascending: true })  // Third sorting
        .order('year', { ascending: true }); // Fourth sorting

      if (error) {
        throw new Error(error.message);
      }

      let filtered = data;
      // if (category !== 'all') {
      //   filtered = data.filter(student => student.category === category);
      // }

      setStudents(data);
      setFilteredStudents(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };


  // Fungsi untuk mengambil data portfolio
  const fetchAndDisplayFilteredByLevel = async (level = 'all') => {
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('students_portofolio')  
        .select('*')  // Select all columns
        .eq('level', level)
        // .order('category', { ascending: true })  // Primary sorting
        // .order('level', { ascending: true }) // Secondary sorting
        .order('name', { ascending: true })  // Third sorting
        .order('year', { ascending: true }); // Fourth sorting

      if (error) {
        throw new Error(error.message);
      }

      let filtered = data;
      if (level !== 'all') {
        filtered = data.filter(student => student.level === level);
      }

      setStudents(data);
      setFilteredStudents(filtered);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fungsi untuk menangani filter kategori
  const filterCategory = (category) => {
  const categoryTitle = category === 'all' ? 'All' : category;
  setSelectedCategoryTitle(categoryTitle);
  fetchAndDisplayStudents(category);
};


  // Fungsi untuk menangani filter 
  const filterHighlight = (highlighted) => {
  setSelectedCategoryTitle('Highlighted Projects');
  fetchAndDisplayHighlightedProject(highlighted);
};

const filterName = (name) => {
  setSelectedCategoryTitle(`Results for "${name}"`);
  fetchAndDisplayFilteredByName(name);
};

const filterYear = (year) => {
  setSelectedCategoryTitle(`Year: ${year}`);
  fetchAndDisplayFilteredByYear(year);
};

const filterLevel = (level) => {
  const levelTitle = level === 'all' ? 'All Levels' : level;
  setSelectedCategoryTitle(levelTitle);
  fetchAndDisplayFilteredByLevel(level);
};

  

  useEffect(() => {
    fetchAndDisplayStudents();
  }, []);

  const [highlightedProjects, setHighlightedProjects] = useState([]);

// Fetch highlighted projects for the carousel
useEffect(() => {
  const fetchHighlighted = async () => {
    const { data, error } = await supabase
      .from('students_portofolio')
      .select('*')
      .eq('highlighted', true)
      .order('year', { ascending: true });

    if (!error) {
      setHighlightedProjects(data);
    }
  };

  fetchHighlighted();
}, []);

  return (
    <div className="container-fluid px-2">
      {/* Navbar */}
       {/* Heroes Section */}
        <header className="hero">
            <section className="container-fluid p-0">
                <div className="row align-items-center flex-column-reverse flex-lg-row m-0">
                    <div className="col-lg-6 text-center text-lg-start p-4">
                        <h1 className="display-4 fw-bold mb-3">Timedoor Academy Cikarang Students Portfolio</h1>
                        <p className="lead mb-4">Welcome to our Student Project Collection — a space where creativity, curiosity, and learning come to life. Here you'll find a variety of projects built by students from different backgrounds and disciplines. From innovative apps and websites to hands-on experiments and collaborative assignments, each project reflects hard work, growth, and the drive to explore new ideas. Dive in and get inspired!</p>
                        <a href="#" className="btn btn-light btn-lg me-2 mb-2">
                            Highlighted
                        </a>
                        <a href="#" className="btn btn-outline-light btn-lg mb-2">
                            Submit Now
                        </a>
                    </div>
                    <div className="col-lg-6 p-0">
                        <img src={logo} alt="heroimage" className="img-fluid w-100" style={{ maxHeight: '500px', objectFit: 'cover' }} />
                    </div>
                </div>
            </section>
        </header>

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
      <defs>
        <linearGradient id="grad1" gradientTransform="rotate(45)">
          <stop offset="0%" style={{ stopColor: '#09b114', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#61fc6b', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <path
        fill="url(#grad1)"
        fillOpacity="1"
        d="M0,96L60,122.7C120,149,240,203,360,202.7C480,203,600,149,720,106.7C840,64,960,32,1080,37.3C1200,43,1320,85,1380,106.7L1440,128L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
      />
    </svg>
    {/* Highlighted Project Section */}
    <section className="container my-5">
      <h2 className="text-center mb-4 text-success">🌟 Highlighted Projects</h2>
      {highlightedProjects.length === 0 ? (
        <p className="text-center">No highlighted projects available.</p>
      ) : (
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
        >
          {highlightedProjects.map((project, index) => (
            <SwiperSlide key={index}>
            <div
              className="card d-flex flex-row align-items-stretch h-100"
              style={{ minHeight: '500px', maxHeight: '300px' }}
            >
              <div className="col-6">
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  <img
                    src={project.image_url || noimage}
                    onError={(e) => (e.currentTarget.src = noimage)}
                    alt={project.title}
                    className="img-fluid h-100 w-100"
                    style={{ objectFit: 'cover', borderTopLeftRadius: '0.25rem', borderBottomLeftRadius: '0.25rem' }}
                  />
                </a>
              </div>
              <div className="col-5 d-flex flex-column justify-content-between p-3">
                <div>
                  <h5 className="card-title project-card-text">{project.title}</h5>
                  <p className="mb-1 project-card-text">Category: {project.category}</p>
                  <p className="mb-1 project-card-text" >Level: {project.level}</p>
                  <p className="mb-2 project-card-text" >Name: {project.name}</p>
                </div>
                <div className='d-flex justify-content-end'>
                  <a href={project.link} className="btn btn-success mt-2">
                    View Project
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>
          ))}
        </Swiper>
      )}
    </section>

      {/* Header */}
      <header className="text-center py-4  text-success">
        <h1>Student Portfolio</h1>
      </header>
      

      {/* Category Filter Navigation */}
      <nav id="categories" className="text-center mb-4 px-2">
        <div className="d-flex flex-wrap justify-content-center gap-2">
          <button className="btn btn-outline-success mx-1" onClick={() => filterCategory('all')}>All</button>
          <button className="btn btn-outline-success mx-1" onClick={() => filterHighlight(true)}>Highlighted Projects</button>
          <button className="btn btn-outline-success mx-1" onClick={() => filterCategory('Junior Coder')}>Junior Coder</button>
          <button className="btn btn-outline-success mx-1" onClick={() => filterCategory('Code Adventure')}>Code Adventure</button>
          <button className="btn btn-outline-success mx-1" onClick={() => filterCategory('Python Developer')}>Python Developer</button>
          <button className="btn btn-outline-success mx-1" onClick={() => filterCategory('Software Engineer')}>Software Engineer</button>
          <button className="btn btn-outline-success mx-1" onClick={() => filterCategory('AI Engineer')}>AI Engineer</button>
          <button className="btn btn-outline-success mx-1" onClick={() => filterCategory('Coding Camp')}>Coding Camp</button>
          <button className="btn btn-outline-success mx-1" onClick={() => filterCategory('Design Camp')}>Design Camp</button>
        </div>
      </nav>
      
      <nav className="container py-4">
        <div className="row gy-3">
          <div className="col-12 col-md-3">
            <div className="dropdown">
              <button className="btn btn-outline-success w-100 dropdown-toggle" type="button" data-bs-toggle="dropdown">
                Filter by Level
              </button>
              <ul className="dropdown-menu w-100">
                <li><a className="dropdown-item" onClick={() => filterLevel('all')}>All</a></li>
                <li><a className="dropdown-item" onClick={() => filterLevel('3D Animator')}>3D Animator</a></li>
                    <li><a className="dropdown-item" onClick={() => filterLevel('Website Designer')}>Website Designer</a></li>
                    <li><a className="dropdown-item" onClick={() => filterLevel('Virtual World Maker')}>Virtual World Maker</a></li>
                    <li><a className="dropdown-item" onClick={() => filterLevel('Little Programmer')}>Little Programmer</a></li>
                    <li><a className="dropdown-item" onClick={() => filterLevel('Xplorer')}>Xplorer</a></li>
                    <li><a className="dropdown-item" onClick={() => filterLevel('Teens Programmer')}>Teens Programmer</a></li>
                    <li><a className="dropdown-item" onClick={() => filterLevel('Game Dev')}>Game Dev</a></li>
                    <li><a className="dropdown-item" onClick={() => filterLevel('App Dev')}>App Dev</a></li>
                    <li><a className="dropdown-item" onClick={() => filterLevel('Web Dev')}>Web Dev</a></li>
                    <li><a className="dropdown-item" onClick={() => filterLevel('Roblox Dev')}>Roblox Dev</a></li>
                    <li><a className="dropdown-item" onClick={() => filterLevel('AI')}>AI</a></li>
                    <li><a className="dropdown-item" onClick={() => filterLevel('AI')}>Data Science</a></li>
                    <li><a className="dropdown-item" onClick={() => filterLevel('Animation')}>Animation</a></li>
              </ul>
            </div>
          </div>

     
          <div className="col-12 col-md-3">
            <input
              type="text"
              value={inputName}
              onChange={handleInputNameChange}
              placeholder="Enter Name"
              className="form-control"
            />
          </div>

        

          <div className="col-12 col-md-2">
            <button className="btn btn-outline-success w-100" onClick={handleFilterName}>
              Filter by Name
            </button>
          </div>
        
          <div className="col-12 col-md-2">
            <input
              type="text"
              value={inputYear}
              onChange={handleInputYearChange}
              placeholder="Enter Year"
              className="form-control"
            />
          </div>

          <div className="col-12 col-md-2">
            <button className="btn btn-outline-success w-100" onClick={handleFilterYear}>
            Filter by Year
            </button>
          </div>
        </div> 
      </nav>

      {/* Loading Spinner */}
      {loading && (
        <div className="text-center my-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {/* Portfolio Section */}
      <section id="portfolio" className="container my-5">
          <h2 className="text-center mb-4 text-success">{selectedCategoryTitle}</h2>
          {!loading && filteredStudents.length === 0 ? (
            <p className="text-center text-danger">No students found for this category.</p>
          ) : (
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={20}
              slidesPerView={1}
              breakpoints={{
                576: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                992: { slidesPerView: 3 },
                1200: { slidesPerView: 4 },
              }}
              navigation
              
            >
              {filteredStudents.map((student, index) => (
                <SwiperSlide key={index}>
                  <div className="card h-100">
                    <a href={student.link} target="_blank" rel="noopener noreferrer">
                      <img
                        src={student.image_url || noimage}
                        onError={(e) => e.currentTarget.src = noimage}
                        className="card-img-top"
                        alt={student.title}
                        style={{ objectFit: 'cover', height: '200px' }}
                      />
                    </a>
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title">{student.title}</h5>
                      <p className="card-text">Category: {student.category}</p>
                      <p className="card-text">Level: {student.level}</p>
                      <p className="card-text">Name: {student.name}</p>
                      <a href={student.link} className="btn btn-success mt-auto">
                        View
                      </a>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </section>
        
    </div>
  );
}

export default Home;
