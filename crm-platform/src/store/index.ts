import { defineStore } from 'pinia';

export const useMainStore = defineStore('main', {
  state: () => ({
    user: null as any,
    customers: [] as any[],
    leads: [] as any[],
    deals: [] as any[],
    loading: false,
    sidebarCollapsed: false,
  }),
  
  getters: {
    customerCount: (state) => state.customers.length,
    leadCount: (state) => state.leads.length,
    dealCount: (state) => state.deals.length,
    activeDeals: (state) => state.deals.filter((deal: any) => deal.status === 'active'),
  },
  
  actions: {
    setUser(userData: any) {
      this.user = userData;
    },
    
    setCustomers(customers: any[]) {
      this.customers = customers;
    },
    
    addCustomer(customer: any) {
      this.customers.push(customer);
    },
    
    updateCustomer(id: string, updatedData: any) {
      const index = this.customers.findIndex(c => c.id === id);
      if (index !== -1) {
        this.customers[index] = { ...this.customers[index], ...updatedData };
      }
    },
    
    deleteCustomer(id: string) {
      this.customers = this.customers.filter(c => c.id !== id);
    },
    
    setLeads(leads: any[]) {
      this.leads = leads;
    },
    
    addLead(lead: any) {
      this.leads.push(lead);
    },
    
    setDeals(deals: any[]) {
      this.deals = deals;
    },
    
    setLoading(status: boolean) {
      this.loading = status;
    },
    
    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed;
    }
  },
});