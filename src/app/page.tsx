'use client';

import { useState } from 'react';
import { THEMES } from '@/lib/data';
import { Theme } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/lib/auth';
import { ShoppingCart, Star, Check, CreditCard, Settings, LogOut, TrendingUp, Users, DollarSign, Download } from 'lucide-react';
import { toast } from 'sonner';

export default function Home() {
  const { isAuthenticated, isAdmin, login, logout } = useAuth();
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [purchasedThemes, setPurchasedThemes] = useState<string[]>([]);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });

  const handlePurchase = (theme: Theme) => {
    setSelectedTheme(theme);
    setShowPayment(true);
  };

  const handlePayment = () => {
    if (selectedTheme) {
      // Simular pagamento bem-sucedido
      setPurchasedThemes(prev => [...prev, selectedTheme.id]);
      toast.success(`Tema "${selectedTheme.title}" comprado com sucesso!`);
      setShowPayment(false);
      setSelectedTheme(null);
    }
  };

  const handleLogin = () => {
    if (login(loginForm.username, loginForm.password)) {
      setShowLogin(false);
      setShowAdmin(true);
      toast.success('Login realizado com sucesso!');
    } else {
      toast.error('Credenciais inválidas!');
    }
  };

  const handleWithdraw = () => {
    toast.success('Saque solicitado para conta NETELLER com sucesso!');
  };

  // Dados simulados para o painel admin
  const adminStats = {
    totalRevenue: 240,
    totalSales: 12,
    pendingWithdrawals: 240,
    monthlyRevenue: 80
  };

  if (showAdmin && isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4 py-8">
          {/* Header Admin */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Painel Administrativo</h1>
              <p className="text-gray-600">Gerencie seu ThemeHub</p>
            </div>
            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setShowAdmin(false)}>
                Voltar ao Site
              </Button>
              <Button variant="outline" onClick={logout}>
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">€{adminStats.totalRevenue}</div>
                <p className="text-xs text-muted-foreground">
                  +12% em relação ao mês anterior
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Vendas Totais</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{adminStats.totalSales}</div>
                <p className="text-xs text-muted-foreground">
                  +3 vendas esta semana
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Receita Mensal</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">€{adminStats.monthlyRevenue}</div>
                <p className="text-xs text-muted-foreground">
                  Janeiro 2024
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Disponível para Saque</CardTitle>
                <Download className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">€{adminStats.pendingWithdrawals}</div>
                <Button 
                  className="mt-2 w-full bg-green-600 hover:bg-green-700"
                  onClick={handleWithdraw}
                >
                  Sacar via NETELLER
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Vendas Recentes */}
          <Card>
            <CardHeader>
              <CardTitle>Vendas Recentes</CardTitle>
              <CardDescription>
                Últimas transações realizadas na plataforma
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { theme: 'Site de Nicho Especializado', amount: 20, date: '15/01/2024', status: 'Concluída' },
                  { theme: 'Marketplace para Freelancers', amount: 20, date: '14/01/2024', status: 'Concluída' },
                  { theme: 'Plataforma de Cursos Online', amount: 20, date: '13/01/2024', status: 'Concluída' },
                  { theme: 'E-commerce de Produtos Digitais', amount: 20, date: '12/01/2024', status: 'Concluída' }
                ].map((sale, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{sale.theme}</p>
                      <p className="text-sm text-gray-600">{sale.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">€{sale.amount}</p>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {sale.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">TH</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ThemeHub
              </h1>
            </div>
            <Button 
              variant="outline" 
              onClick={() => setShowLogin(true)}
              className="flex items-center gap-2"
            >
              <Settings className="w-4 h-4" />
              Admin
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            4 Temas Completos para Seu
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Negócio Digital
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Cada tema por apenas €20. Templates profissionais com estratégias de monetização comprovadas, 
            ferramentas incluídas e suporte completo para começar seu negócio online hoje mesmo.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Check className="w-4 h-4 text-green-500" />
              <span>Download Imediato</span>
            </div>
            <div className="flex items-center gap-1">
              <Check className="w-4 h-4 text-green-500" />
              <span>Suporte Incluído</span>
            </div>
            <div className="flex items-center gap-1">
              <Check className="w-4 h-4 text-green-500" />
              <span>Atualizações Gratuitas</span>
            </div>
          </div>
        </div>
      </section>

      {/* Themes Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {THEMES.map((theme) => {
              const isPurchased = purchasedThemes.includes(theme.id);
              
              return (
                <Card key={theme.id} className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
                  <div className="relative">
                    <img 
                      src={theme.image} 
                      alt={theme.title}
                      className="w-full h-48 object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-purple-600">
                      {theme.category}
                    </Badge>
                    {isPurchased && (
                      <Badge className="absolute top-4 right-4 bg-green-600">
                        <Check className="w-3 h-3 mr-1" />
                        Comprado
                      </Badge>
                    )}
                  </div>
                  
                  <CardHeader>
                    <CardTitle className="text-xl">{theme.title}</CardTitle>
                    <CardDescription className="text-gray-600">
                      {theme.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2 text-sm text-gray-700">Principais Recursos:</h4>
                      <div className="grid grid-cols-2 gap-1">
                        {theme.features.slice(0, 4).map((feature, index) => (
                          <div key={index} className="flex items-center gap-1 text-xs text-gray-600">
                            <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2 text-sm text-gray-700">Como Monetizar:</h4>
                      <div className="flex flex-wrap gap-1">
                        {theme.monetization.slice(0, 2).map((method, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {method}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>

                  <CardFooter className="flex justify-between items-center pt-6 border-t">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-gray-900">€{theme.price}</span>
                      <div className="flex items-center gap-1 text-yellow-500">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current" />
                        ))}
                      </div>
                    </div>
                    
                    {isPurchased ? (
                      <Button className="bg-green-600 hover:bg-green-700">
                        <Download className="w-4 h-4 mr-2" />
                        Baixar
                      </Button>
                    ) : (
                      <Button 
                        onClick={() => handlePurchase(theme)}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Comprar Agora
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">TH</span>
            </div>
            <h3 className="text-2xl font-bold">ThemeHub</h3>
          </div>
          <p className="text-gray-400 mb-6">
            Sua plataforma completa para temas de negócios digitais de sucesso
          </p>
          <div className="flex justify-center gap-8 text-sm text-gray-400">
            <span>© 2024 ThemeHub</span>
            <span>•</span>
            <span>Todos os direitos reservados</span>
            <span>•</span>
            <span>Pagamentos via NETELLER</span>
          </div>
        </div>
      </footer>

      {/* Login Dialog */}
      <Dialog open={showLogin} onOpenChange={setShowLogin}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Acesso Administrativo</DialogTitle>
            <DialogDescription>
              Entre com suas credenciais de administrador
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="username">Nome de usuário</Label>
              <Input
                id="username"
                value={loginForm.username}
                onChange={(e) => setLoginForm(prev => ({ ...prev, username: e.target.value }))}
                placeholder="AdminBruno"
              />
            </div>
            <div>
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                placeholder="••••••••••••"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLogin(false)}>
              Cancelar
            </Button>
            <Button onClick={handleLogin}>
              Entrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Payment Dialog */}
      <Dialog open={showPayment} onOpenChange={setShowPayment}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Finalizar Compra</DialogTitle>
            <DialogDescription>
              {selectedTheme && `Você está comprando: ${selectedTheme.title}`}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <span>Subtotal:</span>
                <span>€{selectedTheme?.price}</span>
              </div>
              <div className="flex justify-between items-center font-bold text-lg border-t pt-2 mt-2">
                <span>Total:</span>
                <span>€{selectedTheme?.price}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
              <CreditCard className="w-5 h-5 text-blue-600" />
              <span className="text-sm">Pagamento processado via NETELLER</span>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPayment(false)}>
              Cancelar
            </Button>
            <Button onClick={handlePayment} className="bg-green-600 hover:bg-green-700">
              Confirmar Pagamento
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}