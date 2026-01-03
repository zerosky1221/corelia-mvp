import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDeal } from '@/context/DealContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function ListAssetScreen() {
  const navigate = useNavigate();
  const { addAsset } = useDeal();
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.category || !formData.price || !formData.description) {
      toast.error('Please fill in all fields');
      return;
    }

    const priceValue = parseFloat(formData.price);
    if (isNaN(priceValue) || priceValue <= 0) {
      toast.error('Please enter a valid price');
      return;
    }

    const newAsset = {
      name: formData.name,
      category: formData.category,
      price: priceValue,
      description: formData.description,
      priceIndicator: 'fair',
    };

    addAsset(newAsset);
    toast.success('Asset listed successfully');
    navigate('/marketplace');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/')}
              className="hover:bg-muted interactive focus-ring"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl font-medium text-foreground">List an Asset</h1>
              <p className="text-xs text-muted-foreground">Add your digital asset to the marketplace</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        <form onSubmit={handleSubmit}>
          <Card className="p-6 card-elevated border-border/50 space-y-6">
            {/* Asset Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm text-foreground">
                Asset Name
              </Label>
              <Input
                id="name"
                placeholder="e.g., @premium_username or CryptoPunk #1234"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-background border-border text-foreground placeholder:text-muted-foreground focus-ring"
              />
              <p className="text-xs text-muted-foreground">
                Enter the exact name or identifier of your asset
              </p>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category" className="text-sm text-foreground">
                Category
              </Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger className="bg-background border-border text-foreground focus-ring">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="Telegram Username" className="text-foreground hover:bg-muted">
                    Telegram Username
                  </SelectItem>
                  <SelectItem value="NFT" className="text-foreground hover:bg-muted">
                    NFT
                  </SelectItem>
                  <SelectItem value="ENS Domain" className="text-foreground hover:bg-muted">
                    ENS Domain
                  </SelectItem>
                  <SelectItem value="Digital Collectible" className="text-foreground hover:bg-muted">
                    Digital Collectible
                  </SelectItem>
                  <SelectItem value="Other" className="text-foreground hover:bg-muted">
                    Other
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <Label htmlFor="price" className="text-sm text-foreground">
                Price (USD)
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="bg-background border-border text-foreground placeholder:text-muted-foreground pl-7 tabular-nums focus-ring"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Set your asking price in USD
              </p>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-sm text-foreground">
                Description
              </Label>
              <Textarea
                id="description"
                placeholder="Describe your asset, its uniqueness, and any relevant details..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="bg-background border-border text-foreground placeholder:text-muted-foreground resize-none focus-ring"
              />
              <p className="text-xs text-muted-foreground">
                Provide clear details to help buyers understand your asset
              </p>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-3 mt-6">
            <Button
              type="submit"
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium interactive focus-ring"
              size="lg"
            >
              List Asset
            </Button>
            
            <Button
              type="button"
              onClick={() => navigate('/')}
              variant="outline"
              className="w-full h-12 bg-transparent border-border hover:bg-card text-foreground font-normal interactive focus-ring"
              size="lg"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
