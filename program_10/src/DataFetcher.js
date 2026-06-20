import React, { Component } from 'react';
import axios from 'axios';

class DataFetcher extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: [],
      searchTerm: '',
      error: null,
    };
  }

  componentDidMount() {
    this.fetchData();
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.searchTerm !== this.state.searchTerm) {
      this.fetchData();
    }
  }

  fetchData = () => {
    axios.get('https://jsonplaceholder.typicode.com/posts')
      .then(response => {
        this.setState({ data: response.data, error: null });
      })
      .catch(error => {
        this.setState({ error: 'Failed to fetch data' });
      });
  };

  handleSearch = (event) => {
    this.setState({ searchTerm: event.target.value });
  };

  render() {
    const { data, searchTerm, error } = this.state;
    const filteredData = data.filter(item => item.title.includes(searchTerm));

    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h1 style={{ textAlign: 'center' }}>Data Fetcher</h1>
        <input
          type="text"
          placeholder="Search..."
          onChange={this.handleSearch}
          style={{ width: '100%', padding: '10px', marginBottom: '15px', fontSize: '16px' }}
        />
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {filteredData.slice(0, 20).map(item => (
            <li key={item.id} style={{ padding: '10px', border: '1px solid #ddd', marginBottom: '5px', borderRadius: '4px' }}>
              {item.title}
            </li>
          ))}
        </ul>
        {filteredData.length === 0 && !error && <p style={{ textAlign: 'center' }}>No results found.</p>}
      </div>
    );
  }
}
export default DataFetcher;
