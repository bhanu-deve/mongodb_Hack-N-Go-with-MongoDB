const mongoose = require('mongoose');

const migrationJobSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: String,
  
  // Source Database Configuration
  sourceConfig: {
    uri: {
      type: String,
      required: true
    },
    database: String,
    collections: [String]
  },
  
  // Target Database Configuration
  targetConfig: {
    uri: {
      type: String,
      required: true
    },
    database: String,
    collections: [{
      sourceName: String,
      targetName: String,
      mappingRules: mongoose.Schema.Types.Mixed
    }]
  },
  
  // Status and Progress
  status: {
    type: String,
    enum: ['draft', 'analyzing', 'planned', 'in-progress', 'completed', 'failed', 'cancelled'],
    default: 'draft'
  },
  
  // Analysis Results
  analysisReport: {
    sourceCollections: [{
      name: String,
      documentCount: Number,
      sampleSchema: mongoose.Schema.Types.Mixed,
      estimatedSize: Number
    }],
    recommendations: [{
      type: String,
      message: String,
      confidence: Number
    }],
    potentialIssues: [String]
  },
  
  // Migration Plan
  migrationPlan: {
    collections: [{
      sourceName: String,
      targetName: String,
      documentCount: Number,
      transformationRules: mongoose.Schema.Types.Mixed,
      status: {
        type: String,
        enum: ['pending', 'running', 'completed', 'failed'],
        default: 'pending'
      },
      progress: {
        documentsProcessed: { type: Number, default: 0 },
        documentsFailed: { type: Number, default: 0 },
        startTime: Date,
        endTime: Date
      }
    }],
    totalDocuments: Number,
    estimatedTime: Number
  },
  
  // Execution Logs
  logs: [{
    level: {
      type: String,
      enum: ['info', 'warning', 'error', 'success']
    },
    message: String,
    collection: String,
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Validation Results
  validationReport: {
    collectionsValidated: Number,
    documentsValidated: Number,
    failedValidations: Number,
    details: [{
      collection: String,
      documentsChecked: Number,
      errors: [String],
      warnings: [String]
    }],
    passed: Boolean
  },
  
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  createdAt: {
    type: Date,
    default: Date.now
  },
  
  startedAt: Date,
  completedAt: Date
});

// Add log method
migrationJobSchema.methods.addLog = function(level, message, collection = null) {
  this.logs.push({ level, message, collection, timestamp: new Date() });
  return this.save();
};

module.exports = mongoose.model('MigrationJob', migrationJobSchema);