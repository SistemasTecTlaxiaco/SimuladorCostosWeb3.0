/**
 * ============================================
 * DATA.JS - Catálogos y Constantes
 * Simulador de Costos Web 3.0
 * ============================================
 */

// ============================================
// TIPOS DE PROYECTO WEB 3.0
// ============================================
const PROJECT_TYPES = {
    defi: {
        id: 'defi',
        name: 'DeFi',
        icon: '🔷',
        description: 'Decentralized Finance - Exchanges, Lending, Staking',
        complexity: 'Alta',
        baseMonths: 4,
        multiplier: 1.3,
        features: [
            'Smart Contracts complejos',
            'Integración con múltiples tokens',
            'Sistemas de liquidez',
            'Oráculos de precios'
        ]
    },
    nft: {
        id: 'nft',
        name: 'NFT Marketplace',
        icon: '🎨',
        description: 'Creación, venta y subastas de NFTs',
        complexity: 'Media-Alta',
        baseMonths: 3,
        multiplier: 1.1,
        features: [
            'Minting de NFTs',
            'Marketplace con subastas',
            'Royalties automáticos',
            'Integración IPFS'
        ]
    },
    dao: {
        id: 'dao',
        name: 'DAO',
        icon: '🏛️',
        description: 'Decentralized Autonomous Organization',
        complexity: 'Alta',
        baseMonths: 4,
        multiplier: 1.25,
        features: [
            'Gobernanza on-chain',
            'Sistema de votación',
            'Tesorería descentralizada',
            'Propuestas y quórum'
        ]
    },
    gamefi: {
        id: 'gamefi',
        name: 'Metaverse/GameFi',
        icon: '🎮',
        description: 'Juegos blockchain con economía tokenizada',
        complexity: 'Muy Alta',
        baseMonths: 6,
        multiplier: 1.5,
        features: [
            'Economía play-to-earn',
            'NFTs como assets del juego',
            'Marketplace in-game',
            'Tokenomics complejo'
        ]
    },
    dapp: {
        id: 'dapp',
        name: 'DApp Genérica',
        icon: '🌐',
        description: 'Aplicación descentralizada personalizada',
        complexity: 'Media',
        baseMonths: 3,
        multiplier: 1.0,
        features: [
            'Smart contracts custom',
            'Frontend Web3',
            'Wallet integration',
            'Transacciones on-chain'
        ]
    },
    bridge: {
        id: 'bridge',
        name: 'Cross-chain Bridge',
        icon: '🔗',
        description: 'Puente entre diferentes blockchains',
        complexity: 'Muy Alta',
        baseMonths: 5,
        multiplier: 1.6,
        features: [
            'Multi-chain support',
            'Validadores descentralizados',
            'Seguridad avanzada',
            'Atomic swaps'
        ]
    },
    token: {
        id: 'token',
        name: 'Token Launch Platform',
        icon: '💎',
        description: 'Plataforma para lanzamiento de tokens',
        complexity: 'Media-Alta',
        baseMonths: 3,
        multiplier: 1.15,
        features: [
            'Launchpad/IDO',
            'Vesting schedules',
            'Staking rewards',
            'Token distribution'
        ]
    }
};

// ============================================
// ALCANCES DEL PROYECTO
// ============================================
const PROJECT_SCOPES = {
    mvp: {
        id: 'mvp',
        name: 'MVP',
        icon: '🚀',
        description: 'Minimum Viable Product',
        months: '1-2',
        multiplier: 0.6,
        features: [
            'Core features only',
            'Basic UI/UX',
            'Single blockchain',
            'Basic testing',
            'Minimal security review'
        ],
        sprintRange: { min: 2, max: 4 }
    },
    full: {
        id: 'full',
        name: 'Full Product',
        icon: '📦',
        description: 'Producto completo y pulido',
        months: '3-6',
        multiplier: 1.0,
        features: [
            'All planned features',
            'Polished UI/UX',
            'Multi-wallet support',
            'Comprehensive testing',
            'Security audit included',
            'Documentation'
        ],
        sprintRange: { min: 6, max: 12 }
    },
    enterprise: {
        id: 'enterprise',
        name: 'Enterprise',
        icon: '🏢',
        description: 'Solución empresarial escalable',
        months: '6-12+',
        multiplier: 1.8,
        features: [
            'Enterprise-grade features',
            'Multi-chain support',
            'Advanced analytics',
            'Premium security audits',
            'SLA support',
            '24/7 monitoring',
            'Compliance ready'
        ],
        sprintRange: { min: 12, max: 24 }
    }
};

// ============================================
// ROLES DEL EQUIPO
// ============================================
const TEAM_ROLES = {
    product_owner: {
        id: 'product_owner',
        name: 'Product Owner',
        icon: '👔',
        required: true,
        rateRange: { min: 80, max: 120 },
        defaultRate: 100,
        description: 'Define la visión del producto y prioriza el backlog'
    },
    scrum_master: {
        id: 'scrum_master',
        name: 'Scrum Master',
        icon: '📋',
        required: false,
        rateRange: { min: 70, max: 100 },
        defaultRate: 85,
        description: 'Facilita el proceso ágil y elimina impedimentos'
    },
    frontend_dev: {
        id: 'frontend_dev',
        name: 'Frontend Developer',
        icon: '🎨',
        required: true,
        rateRange: { min: 60, max: 90 },
        defaultRate: 75,
        description: 'Desarrolla la interfaz de usuario Web3'
    },
    backend_dev: {
        id: 'backend_dev',
        name: 'Backend Developer',
        icon: '⚙️',
        required: true,
        rateRange: { min: 65, max: 95 },
        defaultRate: 80,
        description: 'APIs, bases de datos e integraciones'
    },
    smart_contract_dev: {
        id: 'smart_contract_dev',
        name: 'Smart Contract Dev',
        icon: '📜',
        required: true,
        rateRange: { min: 100, max: 150 },
        defaultRate: 125,
        description: 'Desarrolla y audita contratos en Solidity/Rust'
    },
    blockchain_architect: {
        id: 'blockchain_architect',
        name: 'Blockchain Architect',
        icon: '🏗️',
        required: false,
        rateRange: { min: 120, max: 180 },
        defaultRate: 150,
        description: 'Diseña la arquitectura blockchain del sistema'
    },
    ui_ux_designer: {
        id: 'ui_ux_designer',
        name: 'UI/UX Designer',
        icon: '🎯',
        required: true,
        rateRange: { min: 55, max: 85 },
        defaultRate: 70,
        description: 'Diseña la experiencia de usuario'
    },
    qa_tester: {
        id: 'qa_tester',
        name: 'QA Tester',
        icon: '🔍',
        required: true,
        rateRange: { min: 45, max: 70 },
        defaultRate: 55,
        description: 'Testing y aseguramiento de calidad'
    },
    devops_engineer: {
        id: 'devops_engineer',
        name: 'DevOps Engineer',
        icon: '🚀',
        required: false,
        rateRange: { min: 75, max: 110 },
        defaultRate: 90,
        description: 'CI/CD, infraestructura y deployments'
    },
    security_auditor: {
        id: 'security_auditor',
        name: 'Security Auditor',
        icon: '🛡️',
        required: false,
        recommended: true,
        rateRange: { min: 90, max: 140 },
        defaultRate: 115,
        description: 'Auditoría de seguridad de smart contracts'
    }
};

// ============================================
// DEDICACIÓN DEL EQUIPO
// ============================================
const DEDICATION_TYPES = {
    fulltime: {
        id: 'fulltime',
        name: 'Full-time',
        hoursPerWeek: 40,
        multiplier: 1.0
    },
    parttime: {
        id: 'parttime',
        name: 'Part-time',
        hoursPerWeek: 20,
        multiplier: 0.5
    },
    consultant: {
        id: 'consultant',
        name: 'Consultant',
        hoursPerWeek: 10,
        multiplier: 0.25
    }
};

// ============================================
// INFRAESTRUCTURA WEB 3.0
// ============================================
const INFRASTRUCTURE = {
    nodes: {
        title: 'Blockchain Nodes',
        icon: '🔗',
        options: {
            alchemy_free: { name: 'Alchemy Free', price: 0, description: 'Limited requests' },
            alchemy_growth: { name: 'Alchemy Growth', price: 49, description: '300M compute units' },
            alchemy_scale: { name: 'Alchemy Scale', price: 199, description: '1.5B compute units' },
            infura_free: { name: 'Infura Free', price: 0, description: '100K requests/day' },
            infura_developer: { name: 'Infura Developer', price: 50, description: '200K requests/day' },
            infura_team: { name: 'Infura Team', price: 225, description: '1M requests/day' },
            quicknode_starter: { name: 'QuickNode Starter', price: 9, description: 'Basic tier' },
            quicknode_growth: { name: 'QuickNode Growth', price: 49, description: 'Standard tier' },
            quicknode_business: { name: 'QuickNode Business', price: 299, description: 'Enterprise tier' },
            stellar_horizon: { name: 'Stellar Horizon (Futurenet)', price: 0, description: 'Testnet Access' },
            stellar_core: { name: 'Stellar Core Node', price: 150, description: 'Validator Node' },
            self_hosted: { name: 'Nodo Propio', price: 500, setupCost: 2000, description: 'Full control' }
        }
    },
    storage: {
        title: 'Storage Descentralizado',
        icon: '💾',
        options: {
            ipfs_free: { name: 'IPFS (Self-hosted)', price: 0, description: 'Requiere servidor' },
            pinata_free: { name: 'Pinata Free', price: 0, description: '1GB storage' },
            pinata_picnic: { name: 'Pinata Picnic', price: 20, description: '50GB storage' },
            pinata_submarine: { name: 'Pinata Submarine', price: 100, description: '250GB storage' },
            arweave: { name: 'Arweave', price: 15, perGB: true, description: 'Permanent storage' },
            filecoin: { name: 'Filecoin', price: 25, description: 'Decentralized storage' }
        }
    },
    gas: {
        title: 'Gas Fees Estimados (Deploy)',
        icon: '⛽',
        options: {
            ethereum: { name: 'Ethereum Mainnet', min: 1000, max: 5000 },
            polygon: { name: 'Polygon', min: 10, max: 50 },
            solana: { name: 'Solana', min: 5, max: 20 },
            stellar: { name: 'Stellar', min: 1, max: 5 },
            arbitrum: { name: 'Arbitrum', min: 50, max: 200 },
            optimism: { name: 'Optimism', min: 50, max: 200 },
            bsc: { name: 'BNB Chain', min: 20, max: 100 },
            avalanche: { name: 'Avalanche', min: 30, max: 150 }
        }
    },
    audits: {
        title: 'Auditorías de Seguridad',
        icon: '🔐',
        options: {
            auto_tools: { name: 'Auto-audit (Mythril/Slither)', price: 0, description: 'Herramientas automáticas' },
            basic: { name: 'Audit Básico', min: 5000, max: 15000, description: '1-2 contratos simples' },
            complete: { name: 'Audit Completo', min: 15000, max: 50000, description: 'Sistema completo' },
            premium: { name: 'Audit Premium', min: 50000, max: 200000, description: 'Enterprise + bug bounty' }
        }
    }
};

// ============================================
// HERRAMIENTAS Y COSTOS ADICIONALES
// ============================================
const ADDITIONAL_COSTS = {
    tools: {
        title: 'Herramientas de Desarrollo',
        icon: '🛠️',
        items: {
            github_team: { name: 'GitHub Team', pricePerUser: 4, description: 'Control de versiones' },
            figma: { name: 'Figma Professional', pricePerUser: 12, description: 'Diseño colaborativo' },
            testing_tools: { name: 'Testing Tools', price: 100, description: 'Tenderly, Hardhat pro' },
            cicd: { name: 'CI/CD', price: 50, description: 'GitHub Actions/CircleCI' }
        }
    },
    marketing: {
        title: 'Marketing y Comunidad',
        icon: '📢',
        items: {
            landing: { name: 'Website/Landing', min: 2000, max: 10000, oneTime: true },
            community: { name: 'Community Management', min: 1500, max: 5000, perMonth: true },
            prelaunch: { name: 'Marketing Pre-launch', min: 5000, max: 50000, oneTime: true },
            pr: { name: 'PR & Partnerships', min: 10000, max: 100000, oneTime: true }
        }
    }
};

// ============================================
// CONTINGENCIAS
// ============================================
const CONTINGENCY_OPTIONS = [
    { id: 'low', name: 'Bajo', value: 0.10, description: 'Proyecto muy definido' },
    { id: 'medium', name: 'Recomendado', value: 0.15, description: 'Balance ideal' },
    { id: 'high', name: 'Alto', value: 0.20, description: 'Alta incertidumbre' },
    { id: 'very_high', name: 'Muy Alto', value: 0.25, description: 'Proyecto experimental' }
];

// ============================================
// EVENTOS DE SIMULACIÓN
// ============================================
const SIMULATION_EVENTS = {
    positive: [
        {
            id: 'library_found',
            title: '📚 Librería Optimizada',
            description: 'El equipo encontró una librería que ahorra 40 horas de desarrollo.',
            impact: { type: 'hours', value: -40 },
            probability: 0.15
        },
        {
            id: 'clean_audit',
            title: '✅ Auditoría Limpia',
            description: 'La auditoría no encontró vulnerabilidades críticas. Ahorro en re-audit.',
            impact: { type: 'cost', value: -5000 },
            probability: 0.10
        },
        {
            id: 'gas_optimization',
            title: '⚡ Optimización de Gas',
            description: 'Optimización reduce gas fees en 30%.',
            impact: { type: 'percentage', category: 'gas', value: -0.30 },
            probability: 0.12
        },
        {
            id: 'component_reuse',
            title: '🎨 Reutilización de Componentes',
            description: 'Componentes UI reutilizables ahorran tiempo.',
            impact: { type: 'hours', value: -20 },
            probability: 0.18
        },
        {
            id: 'early_finish',
            title: '🚀 Sprint Adelantado',
            description: 'El equipo terminó las tareas antes de lo esperado.',
            impact: { type: 'hours', value: -16 },
            probability: 0.08
        }
    ],
    negative: [
        {
            id: 'critical_bug',
            title: '🐛 Bug Crítico Encontrado',
            description: 'Bug crítico encontrado en testing requiere horas extra de QA.',
            impact: { type: 'hours', value: 40 },
            probability: 0.20
        },
        {
            id: 'security_vulnerability',
            title: '🔒 Vulnerabilidad de Seguridad',
            description: 'Audit encontró vulnerabilidad alta. Requiere corrección urgente.',
            impact: { type: 'cost', value: 10000, extraDays: 7 },
            probability: 0.12
        },
        {
            id: 'scope_change',
            title: '📋 Cambio de Alcance',
            description: 'Cliente solicita cambio de alcance importante.',
            impact: { type: 'hours', value: 80 },
            probability: 0.15
        },
        {
            id: 'solidity_update',
            title: '🔥 Actualización Solidity',
            description: 'Nueva versión de Solidity requiere refactorización.',
            impact: { type: 'hours', value: 60 },
            probability: 0.08
        },
        {
            id: 'gas_spike',
            title: '💸 Incremento de Gas Fees',
            description: 'Gas fees de la red aumentaron significativamente.',
            impact: { type: 'percentage', category: 'gas', value: 0.25 },
            probability: 0.18
        },
        {
            id: 'team_member_sick',
            title: '🤒 Miembro del Equipo Enfermo',
            description: 'Un desarrollador clave no está disponible esta semana.',
            impact: { type: 'days', value: 3 },
            probability: 0.15
        },
        {
            id: 'dependency_issue',
            title: '📦 Problema de Dependencias',
            description: 'Conflicto de dependencias requiere debugging extensivo.',
            impact: { type: 'hours', value: 24 },
            probability: 0.12
        }
    ],
    educational: [
        {
            id: 'architecture_lesson',
            title: '📚 Lección de Arquitectura',
            description: 'Tip: Considera usar proxy patterns para upgradability de contratos.',
            impact: { type: 'info' },
            probability: 0.10
        },
        {
            id: 'testing_reminder',
            title: '🎯 Recordatorio de Testing',
            description: 'Testing coverage debe ser >80% para contratos críticos.',
            impact: { type: 'info' },
            probability: 0.10
        },
        {
            id: 'security_tip',
            title: '🛡️ Tip de Seguridad',
            description: 'Siempre usa SafeMath o Solidity 0.8+ para prevenir overflows.',
            impact: { type: 'info' },
            probability: 0.10
        },
        {
            id: 'documentation_tip',
            title: '📝 Documentación',
            description: 'NatSpec comments ayudan en la auditoría y mantenibilidad.',
            impact: { type: 'info' },
            probability: 0.08
        }
    ]
};

// ============================================
// LOGROS/ACHIEVEMENTS
// ============================================
const ACHIEVEMENTS = {
    budget_master: {
        id: 'budget_master',
        name: 'Presupuesto Maestro',
        icon: '🏆',
        description: 'Completar proyecto dentro del presupuesto',
        points: 500,
        condition: 'budget_under'
    },
    velocity_hero: {
        id: 'velocity_hero',
        name: 'Velocity Hero',
        icon: '⚡',
        description: 'Mantener alta velocity 3 sprints consecutivos',
        points: 300,
        condition: 'high_velocity_streak'
    },
    web3_expert: {
        id: 'web3_expert',
        name: 'Web3 Expert',
        icon: '💎',
        description: 'Completar proyecto DeFi o DAO',
        points: 400,
        condition: 'project_type'
    },
    precise_estimator: {
        id: 'precise_estimator',
        name: 'Estimador Preciso',
        icon: '🎯',
        description: 'Margen de error <5% en estimación final',
        points: 600,
        condition: 'accuracy'
    },
    security_first: {
        id: 'security_first',
        name: 'Security First',
        icon: '🛡️',
        description: 'Incluir audit de seguridad desde el inicio',
        points: 250,
        condition: 'security_audit'
    },
    data_driven: {
        id: 'data_driven',
        name: 'Data Driven',
        icon: '📊',
        description: 'Revisar métricas en cada sprint',
        points: 200,
        condition: 'metrics_review'
    },
    team_builder: {
        id: 'team_builder',
        name: 'Team Builder',
        icon: '👥',
        description: 'Configurar un equipo completo con todos los roles',
        points: 150,
        condition: 'full_team'
    },
    sprint_champion: {
        id: 'sprint_champion',
        name: 'Sprint Champion',
        icon: '🏃',
        description: 'Completar un sprint sin eventos negativos',
        points: 200,
        condition: 'clean_sprint'
    },
    survivor: {
        id: 'survivor',
        name: 'Survivor',
        icon: '💪',
        description: 'Superar 3 eventos negativos en un proyecto',
        points: 350,
        condition: 'overcome_challenges'
    },
    first_simulation: {
        id: 'first_simulation',
        name: 'Primera Simulación',
        icon: '🎮',
        description: 'Completar tu primera simulación',
        points: 100,
        condition: 'first_complete'
    }
};

// ============================================
// SPRINT CONFIGURATION OPTIONS
// ============================================
const SPRINT_CONFIG = {
    durations: [
        { weeks: 1, name: '1 semana', recommended: false },
        { weeks: 2, name: '2 semanas', recommended: true },
        { weeks: 3, name: '3 semanas', recommended: false },
        { weeks: 4, name: '4 semanas', recommended: false }
    ],
    workDays: [
        { days: 5, name: '5 días (L-V)', recommended: true },
        { days: 6, name: '6 días (L-S)', recommended: false }
    ],
    hoursPerDay: [
        { hours: 6, name: '6 horas', recommended: false },
        { hours: 8, name: '8 horas', recommended: true },
        { hours: 10, name: '10 horas', recommended: false }
    ]
};

// ============================================
// ACTIVIDADES POR SPRINT (Base de Datos)
// ============================================
const SPRINT_ACTIVITIES_DB = {
    setup: [
        { task: 'Configuración de entorno de desarrollo', role: 'devops_engineer', hours: 8 },
        { task: 'Diseño de arquitectura inicial', role: 'blockchain_architect', hours: 16 },
        { task: 'Setup de repositorio y CI/CD', role: 'devops_engineer', hours: 12 },
        { task: 'Definición de historias de usuario', role: 'product_owner', hours: 10 },
        { task: 'Diseño de base de datos', role: 'backend_dev', hours: 8 }
    ],
    smart_contracts: [
        { task: 'Desarrollo de contrato ERC-20/Token', role: 'smart_contract_dev', hours: 12 },
        { task: 'Implementación de lógica de Staking', role: 'smart_contract_dev', hours: 20 },
        { task: 'Tests unitarios de contratos', role: 'smart_contract_dev', hours: 16 },
        { task: 'Optimización de Gas', role: 'smart_contract_dev', hours: 8 },
        { task: 'Integración con Oráculos', role: 'smart_contract_dev', hours: 12 }
    ],
    frontend: [
        { task: 'Implementación de Wallet Connect', role: 'frontend_dev', hours: 6 },
        { task: 'Maquetación de Dashboard', role: 'frontend_dev', hours: 16 },
        { task: 'Integración de Web3.js/Ethers', role: 'frontend_dev', hours: 12 },
        { task: 'Diseño de componentes UI', role: 'ui_ux_designer', hours: 10 },
        { task: 'Responsive Design adjustments', role: 'frontend_dev', hours: 8 }
    ],
    backend: [
        { task: 'API REST para datos off-chain', role: 'backend_dev', hours: 16 },
        { task: 'Indexing de eventos blockchain', role: 'backend_dev', hours: 20 },
        { task: 'Autenticación usuarios (Auth0/SIWE)', role: 'backend_dev', hours: 10 },
        { task: 'Configuración de IPFS Pinning', role: 'devops_engineer', hours: 6 }
    ],
    qa: [
        { task: 'Pruebas de integración E2E', role: 'qa_tester', hours: 16 },
        { task: 'Auditoría interna de seguridad', role: 'security_auditor', hours: 24 },
        { task: 'Bug fixing y regresión', role: 'backend_dev', hours: 12 },
        { task: 'Performance testing', role: 'qa_tester', hours: 8 }
    ],
    deployment: [
        { task: 'Despliegue a Testnet', role: 'devops_engineer', hours: 4 },
        { task: 'Verificación de contratos', role: 'smart_contract_dev', hours: 2 },
        { task: 'Preparación de scripts de migración', role: 'blockchain_architect', hours: 8 },
        { task: 'Documentación técnica final', role: 'product_owner', hours: 10 }
    ]
};

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Format currency
 */
function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
}

/**
 * Format number with commas
 */
function formatNumber(value) {
    return new Intl.NumberFormat('en-US').format(value);
}

/**
 * Get random number between min and max
 */
function getRandomInRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Pick random item from array
 */
function pickRandom(array) {
    return array[Math.floor(Math.random() * array.length)];
}

/**
 * Calculate probability hit
 */
function probabilityHit(probability) {
    return Math.random() < probability;
}

// ============================================
// EXPORT (for module compatibility)
// ============================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        PROJECT_TYPES,
        PROJECT_SCOPES,
        TEAM_ROLES,
        DEDICATION_TYPES,
        INFRASTRUCTURE,
        ADDITIONAL_COSTS,
        CONTINGENCY_OPTIONS,
        SIMULATION_EVENTS,
        ACHIEVEMENTS,
        SPRINT_CONFIG,
        SPRINT_ACTIVITIES_DB,
        formatCurrency,
        formatNumber,
        getRandomInRange,
        pickRandom,
        probabilityHit
    };
}
