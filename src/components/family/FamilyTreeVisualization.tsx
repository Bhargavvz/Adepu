'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import { FamilyTreeNode } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PersonNode from './PersonNode';
import TreeControls from './TreeControls';
import PersonDetailModal from './PersonDetailModal';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { useAuth } from '@/contexts/AuthContext';
import { useNotification } from '@/contexts/NotificationContext';

interface FamilyTreeVisualizationProps {
  nodes: FamilyTreeNode[];
  onNodeClick: (node: FamilyTreeNode) => void;
  onAddPerson: () => void;
}

const FamilyTreeVisualization = ({ nodes, onNodeClick, onAddPerson }: FamilyTreeVisualizationProps) => {
  const { user } = useAuth();
  const { addNotification } = useNotification();
  const [filteredNodes, setFilteredNodes] = useState<FamilyTreeNode[]>(nodes);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGeneration, setSelectedGeneration] = useState<string>('all');
  const [selectedNode, setSelectedNode] = useState<FamilyTreeNode | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const treeRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });

  // Filter nodes based on search and generation using useMemo
  const filteredNodesMemo = useMemo(() => {
    let result = nodes;
    
    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(node => 
        node.name.toLowerCase().includes(term) ||
        node.firstName.toLowerCase().includes(term) ||
        node.lastName.toLowerCase().includes(term) ||
        (node.bio && node.bio.toLowerCase().includes(term))
      );
    }
    
    // Apply generation filter
    if (selectedGeneration !== 'all') {
      const gen = parseInt(selectedGeneration);
      result = result.filter(node => node.generation === gen);
    }
    
    return result;
  }, [nodes, searchTerm, selectedGeneration]);

  useEffect(() => {
    setFilteredNodes(filteredNodesMemo);
  }, [filteredNodesMemo]);

  const handleNodeClick = (node: FamilyTreeNode) => {
    setSelectedNode(node);
    setIsModalOpen(true);
    onNodeClick(node);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleGenerationChange = (value: string) => {
    setSelectedGeneration(value);
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.1, 2));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.1, 0.5));
  };

  const handleResetView = () => {
    setZoomLevel(1);
    setPanX(0);
    setPanY(0);
  };

  const handleExport = () => {
    addNotification({
      type: 'info',
      message: 'Export functionality would be implemented here',
    });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 1) return; // Only middle mouse button
    isDragging.current = true;
    dragStart.current = { x: e.clientX - panX, y: e.clientY - panY };
    if (treeRef.current) {
      treeRef.current.style.cursor = 'grabbing';
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    setPanX(e.clientX - dragStart.current.x);
    setPanY(e.clientY - dragStart.current.y);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    if (treeRef.current) {
      treeRef.current.style.cursor = 'grab';
    }
  };

  // Get unique generations for filter
  const generations = Array.from(new Set(nodes.map(node => node.generation)))
    .sort((a, b) => a - b);

  return (
    <div className="flex flex-col h-full">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-4 p-4 border-b">
        <div className="flex items-center gap-2">
          <Input
            placeholder="Search family members..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-64"
          />
        </div>
        
        <Select value={selectedGeneration} onValueChange={handleGenerationChange}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All generations" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All generations</SelectItem>
            {generations.map(gen => (
              <SelectItem key={gen} value={gen.toString()}>
                Generation {gen}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <TreeControls
          zoomLevel={zoomLevel}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onResetView={handleResetView}
          onExport={handleExport}
        />
        
        {user && (
          <Button onClick={onAddPerson} size="sm">
            Add Person
          </Button>
        )}
      </div>
      
      {/* Tree Visualization */}
      <div 
        ref={treeRef}
        className="flex-grow relative overflow-hidden bg-muted/10"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {filteredNodes.length === 0 ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground">
            <p className="text-lg">No family members found</p>
            <p className="text-sm mt-2">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div 
            className="absolute inset-0"
            style={{
              transform: `translate(${panX}px, ${panY}px) scale(${zoomLevel})`,
              transformOrigin: '0 0',
            }}
          >
            <div className="flex flex-col items-center justify-center min-h-full min-w-full p-8">
              {filteredNodes.map(node => (
                <PersonNode
                  key={node.id}
                  node={node}
                  onClick={() => handleNodeClick(node)}
                  isPrivate={!user && node.isPrivate}
                />
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Person Detail Modal */}
      {selectedNode && (
        <PersonDetailModal
          node={selectedNode}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onEdit={() => {
            setIsModalOpen(false);
            // Edit functionality would be implemented here
          }}
        />
      )}
    </div>
  );
};

export default FamilyTreeVisualization;