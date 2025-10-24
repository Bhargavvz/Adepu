'use client';

import { useState } from 'react';
import { User } from '@/types';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Search, Filter, X } from 'lucide-react';

interface MemberSearchProps {
  onSearch: (filters: {
    searchTerm: string;
    generation: string;
    location: string;
    sortBy: string;
  }) => void;
}

const MemberSearch = ({ onSearch }: MemberSearchProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [generation, setGeneration] = useState('all');
  const [location, setLocation] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const handleSearch = () => {
    onSearch({ searchTerm, generation, location, sortBy });
  };

  const handleClear = () => {
    setSearchTerm('');
    setGeneration('all');
    setLocation('all');
    setSortBy('name');
    onSearch({ searchTerm: '', generation: 'all', location: 'all', sortBy: 'name' });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 p-4 bg-muted/50 rounded-lg">
      <div className="flex-1 flex items-center gap-2">
        <Search className="h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1"
        />
      </div>
      
      <div className="flex flex-wrap gap-2">
        <Select value={generation} onValueChange={setGeneration}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Generation" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Generations</SelectItem>
            <SelectItem value="1">Generation 1</SelectItem>
            <SelectItem value="2">Generation 2</SelectItem>
            <SelectItem value="3">Generation 3</SelectItem>
            <SelectItem value="4">Generation 4</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={location} onValueChange={setLocation}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            <SelectItem value="us">United States</SelectItem>
            <SelectItem value="in">India</SelectItem>
            <SelectItem value="ca">Canada</SelectItem>
            <SelectItem value="au">Australia</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Name</SelectItem>
            <SelectItem value="joinDate">Join Date</SelectItem>
            <SelectItem value="generation">Generation</SelectItem>
          </SelectContent>
        </Select>
        
        <div className="flex gap-2">
          <Button onClick={handleSearch}>
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
          <Button variant="outline" onClick={handleClear}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MemberSearch;