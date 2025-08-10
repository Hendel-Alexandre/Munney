// Auth System
let currentUser = null;

// App State
let userData = {
  name: '',
  dailyLimit: 0,
  monthlyLimit: 0,
  savingsGoal: 0,
  selectedGoals: [],
  dailySpent: 0,
  monthlySpent: 0,
  totalSaved: 0,
  transactions: [],
  goals: {}
};

let selectedCategory = '';
let selectedGoal = '';
let currentLanguage = 'en';
let currentTheme = 'light';

// Audio context for sound effects
let audioContext = null;
let audioEnabled = false;

const themes = ['light', 'dark', 'pink'];
let themeIndex = 0;

const translations = {
  en: {
    'welcome': 'Welcome to Munney',
    'create_account': 'Create Account',
    'sign_in': 'Sign In',
    'sign_up': 'Sign Up',
    'sign_out': 'Sign Out',
    'username': 'Username',
    'password': 'Password',
    'name': 'Name',
    'already_have_account': 'Already have an account?',
    'dont_have_account': "Don't have an account?",
    'username_taken': 'Username already taken',
    'username_available': 'Username available',
    'invalid_credentials': 'Invalid username or password',
    'account_created': 'Account created successfully!',
    'lets_start': "Let's get started by setting up your profile",
    'whats_your_name': "What's your name?",
    'enter_name': 'Enter your name',
    'continue': 'Continue',
    'set_goals': 'Set Your Goals',
    'saving_for': 'What are you saving for? Select all that apply.',
    'emergency_fund': 'Emergency Fund',
    'vacation': 'Vacation',
    'other': 'Other',
    'investment': 'Investment',
    'set_limits': 'Set Your Limits',
    'help_track': 'Help us track your spending habits',
    'daily_limit': 'Daily Spending Limit',
    'monthly_limit': 'Monthly Spending Limit',
    'savings_goal': 'Monthly Savings Goal',
    'start_munney': 'Start Using Munney',
    'todays_spending': "Today's Spending",
    'monthly_spending': 'Monthly Spending',
    'savings_progress': 'Savings Progress',
    'money_in': 'Money IN',
    'money_out': 'Money OUT',
    'spending_breakdown': 'Spending Breakdown',
    'recent_transactions': 'Recent Transactions',
    'view_all': 'View All',
    'no_transactions': 'No transactions yet',
    'add_income': 'Add Income',
    'add_expense': 'Add Expense',
    'amount': 'Amount',
    'save_for': 'Save for',
    'category': 'Category',
    'food': 'Food',
    'transport': 'Transport',
    'entertainment': 'Entertainment',
    'shopping': 'Shopping',
    'bills': 'Bills',
    'health': 'Health',
    'settings': 'Settings',
    'preferences': 'Preferences',
    'theme': 'Theme',
    'theme_desc': 'Cycle between light, dark and pink modes',
    'language': 'Language',
    'language_desc': 'Choose your preferred language',
    'account': 'Account',
    'edit_limits': 'Edit Limits & Goals',
    'reset_data': 'Reset All Data',
    'success': 'Success!',
    'transaction_added': 'Transaction added successfully',
    'income_added': 'Income added successfully!',
    'expense_added': 'Expense added successfully!',
    'goal_reached': 'Congratulations! You reached your goal!',
    'near_daily_limit': "You're close to your daily limit!",
    'exceeded_daily': 'You exceeded your daily limit!',
    'near_monthly_limit': "You're close to your monthly limit!",
    'exceeded_monthly': 'You exceeded your monthly limit!',
    'goals_selected': 'goals selected'
  },
  fr: {
    'welcome': 'Bienvenue sur Munney',
    'create_account': 'Créer un compte',
    'sign_in': 'Se connecter',
    'sign_up': "S'inscrire",
    'sign_out': 'Se déconnecter',
    'username': "Nom d'utilisateur",
    'password': 'Mot de passe',
    'name': 'Nom',
    'already_have_account': 'Vous avez déjà un compte ?',
    'dont_have_account': "Vous n'avez pas de compte ?",
    'username_taken': "Nom d'utilisateur déjà pris",
    'username_available': "Nom d'utilisateur disponible",
    'invalid_credentials': "Nom d'utilisateur ou mot de passe invalide",
    'account_created': 'Compte créé avec succès !',
    'lets_start': 'Commençons par configurer votre profil',
    'whats_your_name': 'Quel est votre nom ?',
    'enter_name': 'Entrez votre nom',
    'continue': 'Continuer',
    'set_goals': 'Définissez vos objectifs',
    'saving_for': 'Pour quoi épargnez-vous ? Sélectionnez tout ce qui s\'applique.',
    'emergency_fund': "Fonds d'urgence",
    'vacation': 'Vacances',
    'other': 'Autre',
    'investment': 'Investissement',
    'set_limits': 'Définissez vos limites',
    'help_track': 'Aidez-nous à suivre vos habitudes de dépenses',
    'daily_limit': 'Limite de dépenses quotidiennes',
    'monthly_limit': 'Limite de dépenses mensuelles',
    'savings_goal': "Objectif d'épargne mensuel",
    'start_munney': 'Commencer à utiliser Munney',
    'todays_spending': "Dépenses d'aujourd'hui",
    'monthly_spending': 'Dépenses mensuelles',
    'savings_progress': "Progrès d'épargne",
    'money_in': 'Argent ENTRANT',
    'money_out': 'Argent SORTANT',
    'spending_breakdown': 'Répartition des dépenses',
    'recent_transactions': 'Transactions récentes',
    'view_all': 'Voir tout',
    'no_transactions': 'Aucune transaction pour le moment',
    'add_income': 'Ajouter un revenu',
    'add_expense': 'Ajouter une dépense',
    'amount': 'Montant',
    'save_for': 'Épargner pour',
    'category': 'Catégorie',
    'food': 'Nourriture',
    'transport': 'Transport',
    'entertainment': 'Divertissement',
    'shopping': 'Achats',
    'bills': 'Factures',
    'health': 'Santé',
    'settings': 'Paramètres',
    'preferences': 'Préférences',
    'theme': 'Thème',
    'theme_desc': 'Alterner entre les modes clair, sombre et rose',
    'language': 'Langue',
    'language_desc': 'Choisissez votre langue préférée',
    'account': 'Compte',
    'edit_limits': 'Modifier les limites et objectifs',
    'reset_data': 'Réinitialiser toutes les données',
    'success': 'Succès !',
    'transaction_added': 'Transaction ajoutée avec succès',
    'income_added': 'Revenu ajouté avec succès !',
    'expense_added': 'Dépense ajoutée avec succès !',
    'goal_reached': 'Félicitations ! Vous avez atteint votre objectif !',
    'near_daily_limit': 'Vous approchez de votre limite quotidienne !',
    'exceeded_daily': 'Vous avez dépassé votre limite quotidienne !',
    'near_monthly_limit': 'Vous approchez de votre limite mensuelle !',
    'exceeded_monthly': 'Vous avez dépassé votre limite mensuelle !',
    'goals_selected': 'objectifs sélectionnés'
  }
};

// Auth Functions
function getUserDatabase() {
  const db = localStorage.getItem('munneyUsers');
  return db ? JSON.parse(db) : {};
}

function saveUserDatabase(db) {
  localStorage.setItem('munneyUsers', JSON.stringify(db));
}

function hashPassword(password) {
  // Simple hash function for demo purposes (in real app, use proper hashing)
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return hash.toString();
}

function checkUsernameAvailability(username) {
  const db = getUserDatabase();
  const feedback = document.getElementById('usernameFeedback');
  
  if (!feedback) return;
  
  if (username.length < 3) {
    feedback.textContent = '';
    return;
  }
  
  if (db[username]) {
    feedback.textContent = translations[currentLanguage].username_taken;
    feedback.className = 'input-feedback error';
    return false;
  } else {
    feedback.textContent = translations[currentLanguage].username_available;
    feedback.className = 'input-feedback success';
    return true;
  }
}

function handleRegister(event) {
  event.preventDefault();
  
  const name = document.getElementById('registerName').value.trim();
  const username = document.getElementById('registerUsername').value.trim();
  const password = document.getElementById('registerPassword').value;
  
  if (!name || !username || !password) {
    alert('Please fill in all fields');
    return;
  }
  
  if (password.length < 6) {
    alert('Password must be at least 6 characters long');
    return;
  }
  
  const db = getUserDatabase();
  
  if (db[username]) {
    alert(translations[currentLanguage].username_taken);
    return;
  }
  
  // Create new user
  db[username] = {
    name: name,
    password: hashPassword(password),
    userData: {
      name: name,
      dailyLimit: 0,
      monthlyLimit: 0,
      savingsGoal: 0,
      selectedGoals: [],
      dailySpent: 0,
      monthlySpent: 0,
      totalSaved: 0,
      transactions: [],
      goals: {}
    },
    preferences: {
      theme: currentTheme,
      language: currentLanguage
    }
  };
  
  saveUserDatabase(db);
  
  // Auto login after registration
  currentUser = username;
  userData = { ...db[username].userData };
  loadUserPreferences(db[username].preferences);
  
  localStorage.setItem('currentUser', username);
  
  showSuccessModal(translations[currentLanguage].account_created);
  setTimeout(() => {
    closeModal();
    // Start onboarding for new user
    showScreen('goalsScreen');
  }, 2000);
}

function handleLogin(event) {
  event.preventDefault();
  
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value;
  
  if (!username || !password) {
    alert('Please enter both username and password');
    return;
  }
  
  const db = getUserDatabase();
  const user = db[username];
  
  if (!user || user.password !== hashPassword(password)) {
    alert(translations[currentLanguage].invalid_credentials);
    return;
  }
  
  // Login successful
  currentUser = username;
  userData = { ...user.userData };
  loadUserPreferences(user.preferences);
  
  localStorage.setItem('currentUser', username);
  
  // Check if user has completed onboarding
  if (userData.selectedGoals.length > 0 && userData.dailyLimit > 0) {
    showDashboard();
  } else {
    showScreen('goalsScreen');
  }
}

function logout() {
  if (confirm(translations[currentLanguage].sign_out + '?')) {
    // Save current user data before logout
    if (currentUser) {
      saveUserData();
    }
    
    currentUser = null;
    userData = {
      name: '',
      dailyLimit: 0,
      monthlyLimit: 0,
      savingsGoal: 0,
      selectedGoals: [],
      dailySpent: 0,
      monthlySpent: 0,
      totalSaved: 0,
      transactions: [],
      goals: {}
    };
    
    localStorage.removeItem('currentUser');
    showLogin();
  }
}

function loadUserPreferences(preferences) {
  if (preferences) {
    if (preferences.theme) {
      currentTheme = preferences.theme;
      themeIndex = themes.indexOf(currentTheme);
      initializeTheme();
    }
    if (preferences.language) {
      currentLanguage = preferences.language;
      initializeLanguage();
    }
  }
}

function showLogin() {
  showScreen('loginScreen');
  // Clear forms
  document.getElementById('loginUsername').value = '';
  document.getElementById('loginPassword').value = '';
}

function showRegister() {
  showScreen('registerScreen');
  // Clear forms
  document.getElementById('registerName').value = '';
  document.getElementById('registerUsername').value = '';
  document.getElementById('registerPassword').value = '';
  document.getElementById('usernameFeedback').textContent = '';
}

// Add username availability check
document.addEventListener('DOMContentLoaded', function() {
  const usernameInput = document.getElementById('registerUsername');
  if (usernameInput) {
    usernameInput.addEventListener('input', function() {
      checkUsernameAvailability(this.value.trim());
    });
  }
});

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
  loadGlobalSettings();
  
  // Check if user is logged in
  const savedUser = localStorage.getItem('currentUser');
  if (savedUser) {
    const db = getUserDatabase();
    if (db[savedUser]) {
      currentUser = savedUser;
      userData = { ...db[savedUser].userData };
      loadUserPreferences(db[savedUser].preferences);
      
      // Check if user has completed onboarding
      if (userData.selectedGoals.length > 0 && userData.dailyLimit > 0) {
        showDashboard();
      } else {
        showScreen('goalsScreen');
      }
    } else {
      showLogin();
    }
  } else {
    showLogin();
  }
  
  updateCurrentDate();
  setupEventListeners();
  createSpendingChart();
});

// Local Storage Functions
function saveUserData() {
  if (!currentUser) return;
  
  const db = getUserDatabase();
  if (db[currentUser]) {
    db[currentUser].userData = { ...userData };
    db[currentUser].preferences = {
      theme: currentTheme,
      language: currentLanguage
    };
    saveUserDatabase(db);
  }
}

function loadGlobalSettings() {
  const savedTheme = localStorage.getItem('munneyTheme');
  const savedLang = localStorage.getItem('munneyLanguage');
  
  if (savedTheme && themes.includes(savedTheme)) {
    currentTheme = savedTheme;
    themeIndex = themes.indexOf(currentTheme);
  }
  
  if (savedLang) {
    currentLanguage = savedLang;
  }
  
  initializeTheme();
  initializeLanguage();
}

function saveGlobalSettings() {
  localStorage.setItem('munneyTheme', currentTheme);
  localStorage.setItem('munneyLanguage', currentLanguage);
}

// Theme Functions
function initializeTheme() {
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateAllThemeToggles();
}

function cycleTheme() {
  themeIndex = (themeIndex + 1) % themes.length;
  currentTheme = themes[themeIndex];
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateAllThemeToggles();
  saveGlobalSettings();
  if (currentUser) saveUserData();
}

function updateAllThemeToggles() {
  const toggles = [
    'themeToggleLogin', 'themeToggleRegister',
    'themeToggle', 'themeToggle2', 'themeToggle3', 'themeToggleDash',
    'themeToggleIn', 'themeToggleOut', 'themeToggleSettings', 'themeSettingToggle'
  ];
  
  toggles.forEach(id => {
    const toggle = document.getElementById(id);
    if (toggle) {
      const sunIcon = toggle.querySelector('.sun-icon');
      const moonIcon = toggle.querySelector('.moon-icon');
      const heartIcon = toggle.querySelector('.heart-icon');
      
      if (sunIcon && moonIcon && heartIcon) {
        // Hide all icons first
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'none';
        heartIcon.style.display = 'none';
        
        // Show appropriate icon based on theme
        switch (currentTheme) {
          case 'light':
            sunIcon.style.display = 'block';
            break;
          case 'dark':
            moonIcon.style.display = 'block';
            break;
          case 'pink':
            heartIcon.style.display = 'block';
            break;
        }
      }
      
      if (id === 'themeSettingToggle') {
        toggle.classList.toggle('active', currentTheme !== 'light');
      }
    }
  });
}

// Language Functions
function initializeLanguage() {
  updateLanguageContent();
  updateAllLanguageToggles();
  updateLanguageSelect();
}

function toggleLanguage() {
  currentLanguage = currentLanguage === 'en' ? 'fr' : 'en';
  updateLanguageContent();
  updateAllLanguageToggles();
  saveGlobalSettings();
  if (currentUser) saveUserData();
}

function changeLanguage(lang) {
  currentLanguage = lang;
  updateLanguageContent();
  updateAllLanguageToggles();
  saveGlobalSettings();
  if (currentUser) saveUserData();
}

function updateLanguageContent() {
  document.querySelectorAll('[data-en]').forEach(element => {
    const key = element.getAttribute(`data-${currentLanguage}`);
    if (key) {
      element.textContent = key;
    }
  });
}

function updateAllLanguageToggles() {
  const toggles = [
    'langToggleLogin', 'langToggleRegister',
    'langToggle', 'langToggle2', 'langToggle3', 'langToggleDash',
    'langToggleIn', 'langToggleOut', 'langToggleSettings'
  ];
  
  toggles.forEach(id => {
    const toggle = document.getElementById(id);
    if (toggle) {
      const langText = toggle.querySelector('.lang-text');
      if (langText) {
        langText.textContent = currentLanguage === 'en' ? 'FR' : 'EN';
      }
    }
  });
}

function updateLanguageSelect() {
  const select = document.getElementById('languageSelect');
  if (select) {
    select.value = currentLanguage;
  }
}

// Update goals count display
function updateGoalsCount() {
  const goalsCount = document.querySelector('.goals-count');
  if (goalsCount) {
    const count = userData.selectedGoals.length;
    const word = translations[currentLanguage].goals_selected;
    goalsCount.textContent = `${count} ${word}`;
  }
}

// Screen Management
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  document.getElementById(screenId).classList.add('active');
}

function nextStep(nextScreenId) {
  if (nextScreenId === 'goalsScreen') {
    const name = document.getElementById('userName')?.value.trim();
    if (name) userData.name = name;
  }
  
  if (nextScreenId === 'limitsScreen') {
    if (userData.selectedGoals.length === 0) {
      alert('Please select at least one goal');
      return;
    }
  }
  
  showScreen(nextScreenId);
}

function previousStep(prevScreenId) {
  showScreen(prevScreenId);
}

function completeOnboarding() {
  const dailyLimit = parseFloat(document.getElementById('dailyLimit').value) || 0;
  const monthlyLimit = parseFloat(document.getElementById('monthlyLimit').value) || 0;
  const savingsGoal = parseFloat(document.getElementById('savingsGoal').value) || 0;
  
  if (dailyLimit <= 0 || monthlyLimit <= 0) {
    alert('Please enter valid limits');
    return;
  }
  
  userData.dailyLimit = dailyLimit;
  userData.monthlyLimit = monthlyLimit;
  userData.savingsGoal = savingsGoal;
  
  saveUserData();
  showDashboard();
}

function showDashboard() {
  showScreen('dashboardScreen');
  updateDashboard();
  updateSpendingChart();
}

function showMoneyIn() {
  // Play cash in sound
  playSound('cashin.wav');
  
  showScreen('moneyInScreen');
  populateGoalSelector();
  document.getElementById('incomeAmount').value = '';
  selectedGoal = '';
}

function showMoneyOut() {
  // Play cash out sound
  playSound('cashout.wav');
  
  showScreen('moneyOutScreen');
  document.getElementById('expenseAmount').value = '';
  selectedCategory = '';
  updateCategorySelection();
}

function showSettings() {
  showScreen('settingsScreen');
  updateAllThemeToggles();
  updateLanguageSelect();
}

// Dashboard Functions
function updateCurrentDate() {
  const now = new Date();
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  const dateElement = document.getElementById('currentDate');
  if (dateElement) {
    dateElement.textContent = now.toLocaleDateString(currentLanguage === 'fr' ? 'fr-FR' : 'en-US', options);
  }
}

function updateDashboard() {
  // Update greeting
  const greeting = document.getElementById('userGreeting');
  if (greeting) {
    greeting.textContent = `${translations[currentLanguage].hello || 'Hello'}, ${userData.name}!`;
  }
  
  // Calculate daily and monthly spending
  const today = new Date().toDateString();
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  userData.dailySpent = userData.transactions
    .filter(t => t.type === 'expense' && new Date(t.timestamp).toDateString() === today)
    .reduce((sum, t) => sum + t.amount, 0);
    
  userData.monthlySpent = userData.transactions
    .filter(t => {
      const date = new Date(t.timestamp);
      return t.type === 'expense' && date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    })
    .reduce((sum, t) => sum + t.amount, 0);
    
  userData.totalSaved = userData.transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  // Update stats
  updateStats();
  updateTransactionsList();
}

function updateStats() {
  // Daily spending
  const dailyElement = document.getElementById('dailySpent');
  const dailyProgress = document.getElementById('dailyProgress');
  if (dailyElement) dailyElement.textContent = `$${userData.dailySpent.toLocaleString()}`;
  if (dailyProgress) {
    const percentage = (userData.dailySpent / userData.dailyLimit) * 100;
    dailyProgress.style.width = `${Math.min(percentage, 100)}%`;
  }
  
  // Monthly spending
  const monthlyElement = document.getElementById('monthlySpent');
  const monthlyProgress = document.getElementById('monthlyProgress');
  if (monthlyElement) monthlyElement.textContent = `$${userData.monthlySpent.toLocaleString()}`;
  if (monthlyProgress) {
    const percentage = (userData.monthlySpent / userData.monthlyLimit) * 100;
    monthlyProgress.style.width = `${Math.min(percentage, 100)}%`;
  }
  
  // Savings
  const savingsElement = document.getElementById('savingsAmount');
  const savingsProgress = document.getElementById('savingsProgress');
  if (savingsElement) savingsElement.textContent = `$${userData.totalSaved.toLocaleString()}`;
  if (savingsProgress) {
    const percentage = (userData.totalSaved / userData.savingsGoal) * 100;
    savingsProgress.style.width = `${Math.min(percentage, 100)}%`;
  }
}

function updateTransactionsList() {
  const list = document.getElementById('transactionsList');
  if (!list) return;
  
  if (userData.transactions.length === 0) {
    list.innerHTML = `<p class="empty-state">${translations[currentLanguage].no_transactions}</p>`;
    return;
  }
  
  const recentTransactions = userData.transactions.slice(-5).reverse();
  
  list.innerHTML = recentTransactions.map(transaction => {
    const isIncome = transaction.type === 'income';
    const icon = isIncome ? '📈' : getCategoryIcon(transaction.category);
    const amountClass = isIncome ? 'positive' : 'negative';
    const amountPrefix = isIncome ? '+' : '-';
    const date = new Date(transaction.timestamp).toLocaleDateString();
    
    return `
      <div class="transaction-item">
        <div class="transaction-info">
          <div class="transaction-icon">${icon}</div>
          <div class="transaction-details">
            <h5>${isIncome ? transaction.goal : transaction.category}</h5>
            <p>${date}</p>
          </div>
        </div>
        <span class="transaction-amount ${amountClass}">
          ${amountPrefix}$${transaction.amount.toLocaleString()}
        </span>
      </div>
    `;
  }).join('');
}

function getCategoryIcon(category) {
  const icons = {
    'Food': '🍽️',
    'Transport': '🚗',
    'Entertainment': '🎮',
    'Shopping': '🛍️',
    'Bills': '📄',
    'Health': '⚕️'
  };
  return icons[category] || '💰';
}

// Chart Functions
function createSpendingChart() {
  const canvas = document.getElementById('spendingChart');
  if (!canvas) return;
  
  updateSpendingChart();
}

function updateSpendingChart() {
  const canvas = document.getElementById('spendingChart');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  
  // Clear canvas
  ctx.clearRect(0, 0, width, height);
  
  // Get category data
  const categoryData = {};
  userData.transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      categoryData[t.category] = (categoryData[t.category] || 0) + t.amount;
    });
  
  const categories = Object.keys(categoryData);
  if (categories.length === 0) {
    // Draw empty state
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-muted');
    ctx.font = '14px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No expenses to show', width / 2, height / 2);
    return;
  }
  
  const total = Object.values(categoryData).reduce((sum, val) => sum + val, 0);
  const colors = ['#8b5cf6', '#06b6d4', '#ec4899', '#f59e0b', '#10b981', '#f472b6'];
  
  // Draw pie chart
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) / 3;
  
  let currentAngle = 0;
  
  categories.forEach((category, index) => {
    const value = categoryData[category];
    const percentage = (value / total) * 360;
    const angleInRadians = (percentage * Math.PI) / 180;
    
    // Draw slice
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + angleInRadians);
    ctx.lineTo(centerX, centerY);
    ctx.fillStyle = colors[index % colors.length];
    ctx.fill();
    
    currentAngle += angleInRadians;
  });
  
  // Draw legend
  const legendY = height - 40;
  let legendX = 10;
  
  categories.forEach((category, index) => {
    // Color box
    ctx.fillStyle = colors[index % colors.length];
    ctx.fillRect(legendX, legendY, 12, 12);
    
    // Text
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-secondary');
    ctx.font = '10px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(category, legendX + 16, legendY + 9);
    
    legendX += ctx.measureText(category).width + 30;
  });
}

// Money IN/OUT Functions
function populateGoalSelector() {
  const selector = document.getElementById('goalSelector');
  if (!selector) return;
  
  const goals = ['Emergency Fund', 'Vacation', 'Other', 'Investment'];
  
  selector.innerHTML = goals.map(goal => `
    <div class="goal-item" onclick="selectGoal('${goal}')">
      ${translations[currentLanguage][goal.toLowerCase().replace(' ', '_')] || goal}
    </div>
  `).join('');
}

function selectGoal(goal) {
  selectedGoal = goal;
  document.querySelectorAll('.goal-item').forEach(item => {
    item.classList.remove('selected');
  });
  event.target.classList.add('selected');
}

function addIncome() {
  const amount = parseFloat(document.getElementById('incomeAmount').value) || 0;
  
  if (amount <= 0) {
    alert('Please enter a valid amount');
    return;
  }
  
  if (!selectedGoal) {
    alert('Please select a goal');
    return;
  }
  
  // Add transaction
  userData.transactions.push({
    type: 'income',
    amount: amount,
    goal: selectedGoal,
    timestamp: Date.now()
  });
  
  // Update goals
  if (!userData.goals[selectedGoal]) {
    userData.goals[selectedGoal] = 0;
  }
  userData.goals[selectedGoal] += amount;
  
  saveUserData();
  showSuccessModal(translations[currentLanguage].income_added);
}

function updateCategorySelection() {
  document.querySelectorAll('.category-item').forEach(item => {
    item.classList.remove('selected');
    item.addEventListener('click', () => {
      selectedCategory = item.dataset.category;
      updateCategorySelection();
      item.classList.add('selected');
    });
  });
}

function addExpense() {
  const amount = parseFloat(document.getElementById('expenseAmount').value) || 0;
  
  if (amount <= 0) {
    alert('Please enter a valid amount');
    return;
  }
  
  if (!selectedCategory) {
    alert('Please select a category');
    return;
  }
  
  // Add transaction
  userData.transactions.push({
    type: 'expense',
    amount: amount,
    category: selectedCategory,
    timestamp: Date.now()
  });
  
  saveUserData();
  
  // Check limits and show appropriate messages
  checkSpendingLimits(amount);
  
  showSuccessModal(translations[currentLanguage].expense_added);
}

function checkSpendingLimits(newAmount) {
  const today = new Date().toDateString();
  const dailyTotal = userData.dailySpent + newAmount;
  const monthlyTotal = userData.monthlySpent + newAmount;
  
  // Check daily limit
  const dailyPercentage = (dailyTotal / userData.dailyLimit) * 100;
  if (dailyPercentage >= 100) {
    showAlert(translations[currentLanguage].exceeded_daily, 'warning');
  } else if (dailyPercentage >= 70) {
    showAlert(translations[currentLanguage].near_daily_limit, 'info');
  }
  
  // Check monthly limit
  const monthlyPercentage = (monthlyTotal / userData.monthlyLimit) * 100;
  if (monthlyPercentage >= 100) {
    showAlert(translations[currentLanguage].exceeded_monthly, 'warning');
  } else if (monthlyPercentage >= 70) {
    showAlert(translations[currentLanguage].near_monthly_limit, 'info');
  }
}

// Event Listeners
function setupEventListeners() {
  // Goal selection for onboarding - allow multiple selection
  document.querySelectorAll('.goal-card').forEach(card => {
    card.addEventListener('click', () => {
      const goal = card.dataset.goal;
      if (userData.selectedGoals.includes(goal)) {
        userData.selectedGoals = userData.selectedGoals.filter(g => g !== goal);
        card.classList.remove('selected');
      } else {
        userData.selectedGoals.push(goal);
        card.classList.add('selected');
      }
      updateGoalsCount();
    });
  });
  
  // Category selection
  document.querySelectorAll('.category-item').forEach(item => {
    item.addEventListener('click', () => {
      selectedCategory = item.dataset.category;
      document.querySelectorAll('.category-item').forEach(i => i.classList.remove('selected'));
      item.classList.add('selected');
    });
  });
}

// Audio Functions
function initializeAudio() {
  try {
    // Initialize audio context on first user interaction
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
      audioEnabled = true;
    }
  } catch (e) {
    console.log('Audio not supported:', e);
    audioEnabled = false;
  }
}

function playSound(soundFile) {
  if (!audioEnabled) {
    initializeAudio();
  }
  
  try {
    const audio = new Audio(soundFile);
    audio.volume = 0.5; // Set volume to 50%
    
    // Handle different browser audio policies
    const playPromise = audio.play();
    
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          console.log(`Playing sound: ${soundFile}`);
        })
        .catch(error => {
          console.log(`Could not play sound ${soundFile}:`, error);
          // Try alternative approach for browsers with strict audio policies
          if (error.name === 'NotAllowedError') {
            console.log('Audio blocked by browser policy. User interaction required.');
          }
        });
    }
  } catch (e) {
    console.log(`Error creating audio for ${soundFile}:`, e);
  }
}

// Modal Functions
function showSuccessModal(message) {
  const modal = document.getElementById('successModal');
  const title = document.getElementById('successTitle');
  const messageEl = document.getElementById('successMessage');
  
  title.textContent = translations[currentLanguage]['success'] || 'Success!';
  messageEl.textContent = message;
  
  modal.style.display = 'flex';
  
  // Auto close after 2 seconds
  setTimeout(() => {
    closeModal();
    showDashboard();
  }, 2000);
}

function closeModal() {
  const modal = document.getElementById('successModal');
  modal.style.display = 'none';
}

function showAlert(message, type) {
  // Create temporary alert
  const alert = document.createElement('div');
  alert.className = `alert alert-${type}`;
  alert.textContent = message;
  alert.style.position = 'fixed';
  alert.style.top = '20px';
  alert.style.left = '50%';
  alert.style.transform = 'translateX(-50%)';
  alert.style.zIndex = '9999';
  alert.style.padding = '12px 24px';
  alert.style.borderRadius = '12px';
  alert.style.background = 'var(--color-warning)';
  alert.style.color = 'white';
  alert.style.fontWeight = '600';
  alert.style.backdropFilter = 'blur(10px)';
  alert.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3)';
  
  document.body.appendChild(alert);
  
  setTimeout(() => {
    alert.remove();
  }, 3000);
}

// Settings Functions
function editLimits() {
  const newDailyLimit = prompt('New daily limit:', userData.dailyLimit);
  const newMonthlyLimit = prompt('New monthly limit:', userData.monthlyLimit);
  const newSavingsGoal = prompt('New savings goal:', userData.savingsGoal);
  
  if (newDailyLimit && !isNaN(newDailyLimit) && newDailyLimit > 0) {
    userData.dailyLimit = parseFloat(newDailyLimit);
  }
  
  if (newMonthlyLimit && !isNaN(newMonthlyLimit) && newMonthlyLimit > 0) {
    userData.monthlyLimit = parseFloat(newMonthlyLimit);
  }
  
  if (newSavingsGoal && !isNaN(newSavingsGoal) && newSavingsGoal > 0) {
    userData.savingsGoal = parseFloat(newSavingsGoal);
  }
  
  saveUserData();
  updateDashboard();
}

function resetData() {
  if (confirm(translations[currentLanguage].reset_data + '?')) {
    userData = {
      name: userData.name, // Keep the name
      dailyLimit: 0,
      monthlyLimit: 0,
      savingsGoal: 0,
      selectedGoals: [],
      dailySpent: 0,
      monthlySpent: 0,
      totalSaved: 0,
      transactions: [],
      goals: {}
    };
    saveUserData();
    showScreen('goalsScreen');
  }
}

// Initialize audio on page load and first user interaction
document.addEventListener('DOMContentLoaded', function() {
  // Enable audio on first click anywhere on the page
  document.addEventListener('click', function enableAudio() {
    initializeAudio();
    // Remove this listener after first click
    document.removeEventListener('click', enableAudio);
  }, { once: true });
  
  // Also try to enable audio on any touch event for mobile
  document.addEventListener('touchstart', function enableAudioTouch() {
    initializeAudio();
    document.removeEventListener('touchstart', enableAudioTouch);
  }, { once: true });
  
  // Add universal button click sound
  document.addEventListener('click', function(event) {
    // Check if the clicked element is a button or has button-like classes
    const target = event.target;
    const isButton = target.tagName === 'BUTTON' || 
                    target.classList.contains('btn-primary') ||
                    target.classList.contains('btn-secondary') ||
                    target.classList.contains('action-btn') ||
                    target.classList.contains('goal-card') ||
                    target.classList.contains('category-btn') ||
                    target.classList.contains('theme-toggle') ||
                    target.classList.contains('lang-toggle') ||
                    target.classList.contains('settings-btn') ||
                    target.classList.contains('back-btn') ||
                    target.classList.contains('setting-button') ||
                    target.classList.contains('setting-toggle') ||
                    target.classList.contains('view-all-btn') ||
                    target.closest('button') !== null;
    
    if (isButton && audioEnabled) {
      playSound('button.wav');
    }
  });
});