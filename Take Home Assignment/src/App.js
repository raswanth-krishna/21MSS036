import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import MovieList from './components/MovieList';
import MovieDetail from './components/MovieDetail';
import Header from './components/Header';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Switch>
            <Route exact path="/" component={MovieList} />
            <Route path="/movie/:id" component={MovieDetail} />
          </Switch>
        </main>
      </div>
    </Router>
  );
}

export default App;
