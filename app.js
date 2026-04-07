// ═══════════════════════════════════════
// NeuralAcademy — App Logic
// ═══════════════════════════════════════

// ── DATA ──
const learningPaths = [
  {
    id: 'ml', title: 'Machine Learning', difficulty: 'beginner',
    image: 'assets/ml-icon.png', duration: '8 hours', lessons: 10, progress: 0,
    description: 'Learn the foundations of ML — from linear regression to ensemble methods.',
    fullDescription: 'Machine Learning is the science of getting computers to learn from data without being explicitly programmed. This path covers supervised, unsupervised, and reinforcement learning.',
    content: [
      { title: 'What is Machine Learning?', time: '15 min', desc: 'Overview of ML, its history, and why it matters.',
        body: `<h2>Introduction to Machine Learning</h2><p>Machine Learning (ML) is a subset of Artificial Intelligence that gives systems the ability to <strong>automatically learn and improve</strong> from experience without being explicitly programmed.</p><p>Instead of writing rules by hand, ML algorithms build mathematical models from sample data — known as <em>training data</em> — to make predictions or decisions.</p><h2>Why Machine Learning Matters</h2><p>ML is transforming every industry:</p><ul><li><strong>Healthcare:</strong> Disease diagnosis, drug discovery</li><li><strong>Finance:</strong> Fraud detection, algorithmic trading</li><li><strong>Transportation:</strong> Self-driving cars, route optimization</li><li><strong>Entertainment:</strong> Recommendation engines (Netflix, Spotify)</li></ul><div class="info-box"><h4>💡 Key Insight</h4><p>The core idea: instead of telling a computer exactly what to do, you show it examples and let it figure out the patterns.</p></div><h2>Types of Machine Learning</h2><h3>1. Supervised Learning</h3><p>The algorithm learns from labeled training data. Each example has an input and a known correct output. The goal is to learn a mapping function.</p><h3>2. Unsupervised Learning</h3><p>The algorithm works with unlabeled data and must find hidden patterns or structures on its own — like clustering similar customers together.</p><h3>3. Reinforcement Learning</h3><p>An agent learns by interacting with an environment, receiving rewards or penalties. Think of training a robot to walk.</p>`,
        quiz: { q: 'Which type of ML uses labeled data?', options: ['Unsupervised', 'Supervised', 'Reinforcement', 'Transfer'], answer: 1 }
      },
      { title: 'Supervised vs Unsupervised Learning', time: '20 min', desc: 'Deep dive into the two major paradigms.',
        body: `<h2>Supervised Learning</h2><p>In supervised learning, you have a dataset with input-output pairs. The algorithm learns to predict the output given new inputs.</p><p><strong>Examples:</strong></p><ul><li>Email spam classification (spam or not spam)</li><li>House price prediction</li><li>Medical image classification</li></ul><h2>Unsupervised Learning</h2><p>No labels are provided. The algorithm must discover structure in the data.</p><p><strong>Examples:</strong></p><ul><li>Customer segmentation</li><li>Anomaly detection</li><li>Dimensionality reduction (PCA)</li></ul><h2>Key Differences</h2><pre><code>Feature          | Supervised      | Unsupervised
-----------------+-----------------+---------------
Labels           | Required        | Not required
Goal             | Predict output  | Find patterns
Examples         | Classification  | Clustering
Evaluation       | Accuracy, F1    | Silhouette</code></pre><div class="info-box"><h4>💡 When to Use Which?</h4><p>Use supervised learning when you have labeled data and a clear target. Use unsupervised when you want to explore data structure.</p></div>`,
        quiz: { q: 'Which does NOT require labeled data?', options: ['Classification', 'Regression', 'Clustering', 'Object Detection'], answer: 2 }
      },
      { title: 'Linear Regression', time: '25 min', desc: 'Your first ML algorithm — predicting continuous values.',
        body: `<h2>Linear Regression</h2><p>Linear regression models the relationship between a dependent variable and one or more independent variables using a linear equation:</p><pre><code>y = mx + b</code></pre><p>Where <code>m</code> is the slope (weight) and <code>b</code> is the intercept (bias).</p><h2>How It Works</h2><ol><li>Start with random weights</li><li>Make predictions</li><li>Calculate error (loss)</li><li>Adjust weights to minimize error</li><li>Repeat until convergence</li></ol><h2>Cost Function</h2><p>Mean Squared Error (MSE) measures how wrong our predictions are:</p><pre><code>MSE = (1/n) * Σ(actual - predicted)²</code></pre><h2>Gradient Descent</h2><p>The optimization algorithm that minimizes the cost function by iteratively updating weights in the direction of steepest descent.</p><div class="info-box"><h4>💡 Real-World Use</h4><p>Predicting house prices based on square footage, number of bedrooms, and location.</p></div>`,
        quiz: { q: 'What does MSE stand for?', options: ['Maximum Squared Error', 'Mean Squared Error', 'Minimum Standard Error', 'Mean Standard Error'], answer: 1 }
      },
      { title: 'Classification Algorithms', time: '20 min', desc: 'Logistic regression, decision trees, and more.',
        body: `<h2>Classification</h2><p>Classification predicts <strong>discrete categories</strong> rather than continuous values.</p><h2>Logistic Regression</h2><p>Despite its name, logistic regression is used for classification. It outputs probabilities using the sigmoid function:</p><pre><code>σ(z) = 1 / (1 + e^(-z))</code></pre><h2>Decision Trees</h2><p>A tree-structured model that makes decisions by splitting data based on feature values. Easy to interpret and visualize.</p><h2>K-Nearest Neighbors (KNN)</h2><p>Classifies a data point based on the majority class among its K nearest neighbors in the feature space.</p><div class="info-box"><h4>💡 Tip</h4><p>Start with logistic regression as a baseline — it's simple, fast, and often surprisingly effective.</p></div>`,
        quiz: { q: 'What function does logistic regression use?', options: ['ReLU', 'Sigmoid', 'Tanh', 'Softmax'], answer: 1 }
      },
      { title: 'Model Evaluation & Metrics', time: '18 min', desc: 'Accuracy, precision, recall, F1-score, and confusion matrices.',
        body: `<h2>Why Evaluation Matters</h2><p>A model is only as good as its performance on unseen data. We need proper metrics to assess this.</p><h2>Common Metrics</h2><ul><li><strong>Accuracy:</strong> Percentage of correct predictions</li><li><strong>Precision:</strong> Of all positive predictions, how many were correct?</li><li><strong>Recall:</strong> Of all actual positives, how many did we find?</li><li><strong>F1-Score:</strong> Harmonic mean of precision and recall</li></ul><h2>Confusion Matrix</h2><pre><code>              Predicted
              Pos    Neg
Actual Pos  [ TP  |  FN ]
Actual Neg  [ FP  |  TN ]</code></pre><div class="info-box"><h4>💡 When Accuracy Fails</h4><p>With imbalanced datasets (99% negative), a model predicting all negative gets 99% accuracy but is useless. Use F1-score instead.</p></div>`,
        quiz: { q: 'What combines precision and recall?', options: ['Accuracy', 'AUC', 'F1-Score', 'MSE'], answer: 2 }
      },
      { title: 'Random Forests & Ensemble Methods', time: '22 min', desc: 'Combining multiple models for better predictions.',
        body: `<h2>Ensemble Learning</h2><p>Ensemble methods combine multiple models to produce a more accurate prediction than any single model alone.</p><h2>Random Forest</h2><p>A Random Forest is a collection of <strong>decision trees</strong>, each trained on a random subset of the data. The final prediction is the majority vote (classification) or average (regression) of all trees.</p><h2>How It Works</h2><ol><li><strong>Bootstrap Sampling:</strong> Each tree gets a random sample of data (with replacement)</li><li><strong>Feature Randomness:</strong> Each split considers only a random subset of features</li><li><strong>Aggregation:</strong> All trees vote on the final prediction</li></ol><h2>Other Ensemble Methods</h2><ul><li><strong>Bagging:</strong> Train models on different data subsets in parallel</li><li><strong>Boosting:</strong> Train models sequentially, each fixing previous errors (XGBoost, AdaBoost)</li><li><strong>Stacking:</strong> Use a meta-model to combine predictions from multiple models</li></ul><pre><code>from sklearn.ensemble import RandomForestClassifier\n\nrf = RandomForestClassifier(n_estimators=100)\nrf.fit(X_train, y_train)\naccuracy = rf.score(X_test, y_test)</code></pre><div class="info-box"><h4>💡 Why Random Forests Work</h4><p>By averaging many slightly different trees, random forests reduce overfitting while maintaining high accuracy. They're one of the most reliable ML algorithms.</p></div>`,
        quiz: { q: 'What technique does Random Forest use?', options: ['Single tree', 'Bagging', 'Backpropagation', 'Gradient descent'], answer: 1 }
      },
      { title: 'K-Means Clustering', time: '18 min', desc: 'Grouping similar data points without labels.',
        body: `<h2>What is Clustering?</h2><p>Clustering is an <strong>unsupervised learning</strong> technique that groups similar data points together without predefined labels.</p><h2>K-Means Algorithm</h2><ol><li>Choose K (number of clusters)</li><li>Randomly initialize K centroids</li><li>Assign each point to the nearest centroid</li><li>Recalculate centroids as the mean of assigned points</li><li>Repeat steps 3-4 until convergence</li></ol><h2>Choosing K</h2><p>The <strong>Elbow Method</strong> plots the within-cluster sum of squares (WCSS) for different K values. The "elbow" point suggests the optimal K.</p><pre><code>from sklearn.cluster import KMeans\n\nkmeans = KMeans(n_clusters=3, random_state=42)\nkmeans.fit(data)\nlabels = kmeans.labels_\ncenters = kmeans.cluster_centers_</code></pre><h2>Applications</h2><ul><li><strong>Customer segmentation</strong> — group users by behavior</li><li><strong>Image compression</strong> — reduce colors</li><li><strong>Anomaly detection</strong> — find outliers</li><li><strong>Document clustering</strong> — organize articles by topic</li></ul><div class="info-box"><h4>💡 Limitations</h4><p>K-Means assumes spherical clusters and requires you to specify K in advance. For complex shapes, try DBSCAN or Gaussian Mixture Models.</p></div>`,
        quiz: { q: 'K-Means is which type of learning?', options: ['Supervised', 'Unsupervised', 'Reinforcement', 'Semi-supervised'], answer: 1 }
      },
      { title: 'Feature Engineering', time: '20 min', desc: 'The art of creating better inputs for your models.',
        body: `<h2>What is Feature Engineering?</h2><p>Feature engineering is the process of using domain knowledge to <strong>create, transform, and select</strong> the most informative input features for your ML model.</p><h2>Key Techniques</h2><h3>1. Feature Creation</h3><ul><li>Combine existing features (price per sqft = price / area)</li><li>Extract from dates (day of week, month, hour)</li><li>Text features (word count, sentiment score)</li></ul><h3>2. Feature Transformation</h3><ul><li><strong>Normalization:</strong> Scale to [0,1] range</li><li><strong>Standardization:</strong> Scale to mean=0, std=1</li><li><strong>Log transform:</strong> Handle skewed distributions</li><li><strong>One-hot encoding:</strong> Convert categories to binary columns</li></ul><h3>3. Feature Selection</h3><ul><li><strong>Correlation analysis:</strong> Remove highly correlated features</li><li><strong>Feature importance:</strong> Use Random Forest importance scores</li><li><strong>PCA:</strong> Reduce dimensions while preserving variance</li></ul><pre><code>from sklearn.preprocessing import StandardScaler\n\nscaler = StandardScaler()\nX_scaled = scaler.fit_transform(X)\n\n# One-hot encoding\nimport pandas as pd\nX_encoded = pd.get_dummies(df, columns=['category'])</code></pre><div class="info-box"><h4>💡 The 80/20 Rule</h4><p>In many ML projects, 80% of the performance gain comes from good feature engineering, not from choosing fancy algorithms.</p></div>`,
        quiz: { q: 'What scales features to mean=0?', options: ['Normalization', 'Standardization', 'Encoding', 'PCA'], answer: 1 }
      }
    ]
  },
  {
    id: 'dl', title: 'Deep Learning', difficulty: 'intermediate',
    image: 'assets/dl-icon.png', duration: '10 hours', lessons: 6, progress: 0,
    description: 'Neural networks, CNNs, RNNs, transformers, and modern architectures.',
    fullDescription: 'Deep Learning uses multi-layered neural networks to learn complex representations of data. It powers breakthroughs in vision, language, and generative AI.',
    content: [
      { title: 'Introduction to Neural Networks', time: '20 min', desc: 'Neurons, layers, activation functions, and forward propagation.',
        body: `<h2>What is a Neural Network?</h2><p>A neural network is a computing system inspired by biological neural networks. It consists of interconnected nodes (<strong>neurons</strong>) organized in layers.</p><h2>Architecture</h2><ul><li><strong>Input Layer:</strong> Receives raw data</li><li><strong>Hidden Layers:</strong> Process and transform data</li><li><strong>Output Layer:</strong> Produces the final prediction</li></ul><h2>How a Neuron Works</h2><p>Each neuron computes a weighted sum of its inputs, adds a bias, and applies an <strong>activation function</strong>:</p><pre><code>output = activation(Σ(weight × input) + bias)</code></pre><h2>Activation Functions</h2><ul><li><strong>ReLU:</strong> max(0, x) — most popular for hidden layers</li><li><strong>Sigmoid:</strong> 1/(1+e^-x) — outputs 0 to 1</li><li><strong>Tanh:</strong> outputs -1 to 1</li><li><strong>Softmax:</strong> converts to probability distribution</li></ul><div class="info-box"><h4>💡 Why Deep?</h4><p>"Deep" learning means using neural networks with many hidden layers. More layers allow learning more abstract features.</p></div>`,
        quiz: { q: 'What is the most popular activation for hidden layers?', options: ['Sigmoid', 'Tanh', 'ReLU', 'Softmax'], answer: 2 }
      },
      { title: 'Backpropagation & Training', time: '25 min', desc: 'How neural networks learn through gradient descent.',
        body: `<h2>Backpropagation</h2><p>Backpropagation is the algorithm used to train neural networks. It computes the gradient of the loss function with respect to each weight using the <strong>chain rule</strong> of calculus.</p><h2>The Training Loop</h2><ol><li><strong>Forward pass:</strong> Input flows through the network to produce output</li><li><strong>Compute loss:</strong> Compare prediction to actual value</li><li><strong>Backward pass:</strong> Calculate gradients layer by layer</li><li><strong>Update weights:</strong> Using gradient descent</li></ol><h2>Learning Rate</h2><p>The learning rate controls how big of a step we take during weight updates. Too large = overshooting; too small = slow convergence.</p><div class="info-box"><h4>💡 Key Concept</h4><p>Backpropagation is essentially calculus applied layer by layer. It's the engine that makes deep learning work.</p></div>`,
        quiz: { q: 'What mathematical rule does backpropagation use?', options: ['Product rule', 'Chain rule', 'Power rule', 'Quotient rule'], answer: 1 }
      },
      { title: 'Convolutional Neural Networks (CNNs)', time: '25 min', desc: 'Image recognition and the convolution operation.',
        body: `<h2>CNNs for Computer Vision</h2><p>CNNs are designed to process grid-like data such as images. They use <strong>convolutional layers</strong> to automatically learn spatial features.</p><h2>Key Components</h2><ul><li><strong>Convolutional Layer:</strong> Applies filters to detect features like edges, textures</li><li><strong>Pooling Layer:</strong> Reduces spatial dimensions (max pooling)</li><li><strong>Fully Connected Layer:</strong> Final classification</li></ul><h2>How Convolution Works</h2><p>A small filter (kernel) slides across the image, computing dot products at each position. This creates a feature map highlighting where the pattern was detected.</p><div class="info-box"><h4>💡 Famous CNNs</h4><p>LeNet, AlexNet, VGG, ResNet, EfficientNet — each pushed the boundaries of image recognition.</p></div>`,
        quiz: { q: 'What layer reduces spatial dimensions?', options: ['Convolutional', 'Pooling', 'Dense', 'Dropout'], answer: 1 }
      },
      { title: 'Recurrent Neural Networks (RNNs)', time: '22 min', desc: 'Neural networks for sequential and time-series data.',
        body: `<h2>Why RNNs?</h2><p>Standard neural networks can't handle <strong>sequential data</strong> where order matters (text, time series, speech). RNNs solve this by maintaining a <strong>hidden state</strong> that carries information from previous steps.</p><h2>How RNNs Work</h2><p>At each time step, the network:</p><ol><li>Takes the current input AND the previous hidden state</li><li>Produces an output AND a new hidden state</li><li>Passes the hidden state to the next step</li></ol><pre><code>h_t = tanh(W_hh · h_{t-1} + W_xh · x_t + b)</code></pre><h2>The Vanishing Gradient Problem</h2><p>Standard RNNs struggle with long sequences because gradients shrink exponentially during backpropagation through time.</p><h2>LSTM & GRU</h2><ul><li><strong>LSTM</strong> (Long Short-Term Memory): Uses gates (forget, input, output) to control information flow. Can remember long-range dependencies.</li><li><strong>GRU</strong> (Gated Recurrent Unit): Simplified LSTM with fewer parameters. Often performs similarly.</li></ul><div class="info-box"><h4>💡 Modern Alternative</h4><p>Transformers have largely replaced RNNs for NLP tasks due to parallel processing. But RNNs remain useful for real-time sequential data.</p></div>`,
        quiz: { q: 'What problem do standard RNNs face?', options: ['Overfitting', 'Vanishing gradient', 'Slow training', 'Too many parameters'], answer: 1 }
      },
      { title: 'Regularization & Optimization', time: '20 min', desc: 'Preventing overfitting and choosing the right optimizer.',
        body: `<h2>Regularization Techniques</h2><p>Regularization prevents neural networks from <strong>memorizing</strong> training data instead of learning general patterns.</p><h3>Dropout</h3><p>Randomly "drops" neurons during training (typically 20-50%). Forces the network to learn redundant representations.</p><pre><code>import torch.nn as nn\n\nmodel = nn.Sequential(\n    nn.Linear(784, 256),\n    nn.ReLU(),\n    nn.Dropout(0.3),  # 30% dropout\n    nn.Linear(256, 10)\n)</code></pre><h3>Batch Normalization</h3><p>Normalizes layer inputs to have zero mean and unit variance. Speeds up training and acts as mild regularization.</p><h3>Weight Decay (L2)</h3><p>Adds a penalty for large weights: Loss = Original_Loss + λ · Σ(w²)</p><h2>Optimizers</h2><ul><li><strong>SGD:</strong> Basic gradient descent with momentum</li><li><strong>Adam:</strong> Adaptive learning rates per parameter — most popular</li><li><strong>AdamW:</strong> Adam with proper weight decay — best for transformers</li></ul><h2>Learning Rate Scheduling</h2><ul><li><strong>Step decay:</strong> Reduce LR every N epochs</li><li><strong>Cosine annealing:</strong> Smoothly decrease LR</li><li><strong>Warmup:</strong> Start low, increase, then decay</li></ul><div class="info-box"><h4>💡 Pro Tip</h4><p>Start with Adam optimizer (lr=0.001), add dropout (0.2-0.5), and use early stopping. This works well for most tasks.</p></div>`,
        quiz: { q: 'Which optimizer is most popular for deep learning?', options: ['SGD', 'Adam', 'RMSprop', 'Adagrad'], answer: 1 }
      },
      { title: 'Transfer Learning', time: '22 min', desc: 'Reuse pre-trained models for new tasks with less data.',
        body: `<h2>What is Transfer Learning?</h2><p>Transfer learning takes a model <strong>pre-trained on a large dataset</strong> and adapts it for a new, usually smaller, task. Instead of training from scratch, you leverage existing knowledge.</p><h2>Why It Works</h2><p>Deep networks learn hierarchical features:</p><ul><li><strong>Early layers:</strong> Edges, textures (general features)</li><li><strong>Middle layers:</strong> Shapes, patterns</li><li><strong>Final layers:</strong> Task-specific features</li></ul><p>Early/middle layers transfer well across tasks!</p><h2>Two Approaches</h2><h3>1. Feature Extraction</h3><p>Freeze pre-trained layers, only train a new classification head.</p><h3>2. Fine-Tuning</h3><p>Unfreeze some pre-trained layers and retrain with a small learning rate.</p><pre><code>import torchvision.models as models\n\n# Load pre-trained ResNet\nmodel = models.resnet50(pretrained=True)\n\n# Freeze all layers\nfor param in model.parameters():\n    param.requires_grad = False\n\n# Replace final layer for your task\nmodel.fc = nn.Linear(2048, num_classes)</code></pre><h2>Popular Pre-trained Models</h2><ul><li><strong>Vision:</strong> ResNet, EfficientNet, ViT</li><li><strong>NLP:</strong> BERT, GPT, T5</li><li><strong>Multi-modal:</strong> CLIP, LLaVA</li></ul><div class="info-box"><h4>💡 Game Changer</h4><p>Transfer learning made state-of-the-art AI accessible. You can fine-tune a model that cost millions to train using just a laptop and a few hundred examples.</p></div>`,
        quiz: { q: 'What does fine-tuning do?', options: ['Train from scratch', 'Retrain some pre-trained layers', 'Delete layers', 'Add noise'], answer: 1 }
      }
    ]
  },
  {
    id: 'nlp', title: 'Natural Language Processing', difficulty: 'intermediate',
    image: 'assets/nlp-icon.png', duration: '7 hours', lessons: 5, progress: 0,
    description: 'Text processing, embeddings, transformers, and language models.',
    fullDescription: 'NLP enables computers to understand, interpret, and generate human language. It powers chatbots, translators, and large language models.',
    content: [
      { title: 'Introduction to NLP', time: '18 min', desc: 'What is NLP and why does it matter?',
        body: `<h2>What is NLP?</h2><p>Natural Language Processing (NLP) is a branch of AI that deals with the interaction between computers and human language.</p><h2>Applications</h2><ul><li><strong>Machine Translation:</strong> Google Translate</li><li><strong>Sentiment Analysis:</strong> Understanding opinions in text</li><li><strong>Chatbots:</strong> Customer service automation</li><li><strong>Text Summarization:</strong> Condensing long documents</li><li><strong>Large Language Models:</strong> GPT, Claude, Gemini</li></ul><h2>Challenges</h2><p>Language is ambiguous, context-dependent, and constantly evolving. "Bank" can mean a financial institution or a river bank.</p><div class="info-box"><h4>💡 The NLP Revolution</h4><p>The Transformer architecture (2017) revolutionized NLP and led to modern LLMs that can write, reason, and code.</p></div>`,
        quiz: { q: 'What architecture revolutionized NLP?', options: ['CNN', 'RNN', 'Transformer', 'GAN'], answer: 2 }
      },
      { title: 'Text Preprocessing', time: '15 min', desc: 'Tokenization, stemming, lemmatization, and stop words.',
        body: `<h2>Preprocessing Pipeline</h2><p>Raw text must be cleaned and transformed before feeding it to ML models.</p><h2>Steps</h2><ol><li><strong>Tokenization:</strong> Splitting text into words or subwords</li><li><strong>Lowercasing:</strong> Converting to uniform case</li><li><strong>Stop Word Removal:</strong> Removing common words (the, is, at)</li><li><strong>Stemming:</strong> Reducing words to their root (running → run)</li><li><strong>Lemmatization:</strong> More intelligent root-finding (better → good)</li></ol><div class="info-box"><h4>💡 Modern Approach</h4><p>Modern LLMs use subword tokenization (BPE, WordPiece) which handles rare words better than word-level tokenization.</p></div>`,
        quiz: { q: 'What reduces "running" to "run"?', options: ['Tokenization', 'Lemmatization', 'Stemming', 'Encoding'], answer: 2 }
      },
      { title: 'Word Embeddings', time: '20 min', desc: 'Representing words as dense vectors with semantic meaning.',
        body: `<h2>From Words to Vectors</h2><p>Computers can't understand words directly. We need to convert text into numbers. <strong>Word embeddings</strong> represent words as dense vectors where similar words have similar vectors.</p><h2>One-Hot Encoding (The Old Way)</h2><p>Each word is a sparse vector with a single 1:</p><pre><code>cat  = [1, 0, 0, 0]\ndog  = [0, 1, 0, 0]\nking = [0, 0, 1, 0]</code></pre><p>Problem: No notion of similarity. cat and dog are equally different as cat and king.</p><h2>Word2Vec</h2><p>Trains neural networks to predict words from context. Produces dense vectors (100-300 dimensions) capturing semantic relationships:</p><pre><code>vector("king") - vector("man") + vector("woman") \u2248 vector("queen")</code></pre><h2>Modern Embeddings</h2><ul><li><strong>GloVe:</strong> Global word co-occurrence statistics</li><li><strong>FastText:</strong> Handles out-of-vocabulary words via subword embeddings</li><li><strong>BERT Embeddings:</strong> Context-dependent — "bank" gets different vectors in "river bank" vs "bank account"</li></ul><div class="info-box"><h4>💡 Key Insight</h4><p>Modern LLMs create contextual embeddings — the same word gets different representations depending on surrounding context. This is a huge leap from static embeddings.</p></div>`,
        quiz: { q: 'What captures semantic relationships between words?', options: ['One-hot encoding', 'Word2Vec', 'Bag of words', 'TF-IDF'], answer: 1 }
      },
      { title: 'The Transformer Architecture', time: '25 min', desc: 'The architecture behind GPT, BERT, Claude, and all modern AI.',
        body: `<h2>Attention Is All You Need</h2><p>The <strong>Transformer</strong> (2017) replaced RNNs and revolutionized AI. It processes all tokens in parallel using <strong>self-attention</strong>.</p><h2>Self-Attention Mechanism</h2><p>For each word, self-attention computes how much to "attend to" every other word:</p><pre><code>Attention(Q, K, V) = softmax(Q · K\u1d40 / \u221ad_k) · V\n\nQ = Query  (what am I looking for?)\nK = Key    (what do I contain?)\nV = Value  (what information do I give?)</code></pre><h2>Multi-Head Attention</h2><p>Multiple attention heads run in parallel, each learning different types of relationships (syntactic, semantic, positional).</p><h2>Architecture</h2><ul><li><strong>Encoder:</strong> Processes input (used in BERT)</li><li><strong>Decoder:</strong> Generates output (used in GPT)</li><li><strong>Encoder-Decoder:</strong> Both (used in T5, translation)</li></ul><h2>Key Components</h2><ol><li>Token + position embeddings</li><li>Multi-head self-attention</li><li>Feed-forward neural network</li><li>Layer normalization + residual connections</li></ol><div class="info-box"><h4>💡 Why Transformers Won</h4><p>Unlike RNNs, transformers process all tokens simultaneously (parallelizable on GPUs) and capture long-range dependencies through attention.</p></div>`,
        quiz: { q: 'What mechanism is the core of Transformers?', options: ['Convolution', 'Recurrence', 'Self-attention', 'Pooling'], answer: 2 }
      },
      { title: 'Large Language Models (LLMs)', time: '22 min', desc: 'GPT, BERT, Claude — how modern language models are built.',
        body: `<h2>What are LLMs?</h2><p><strong>Large Language Models</strong> are massive transformer-based models trained on trillions of tokens of text. They can understand and generate human-like language.</p><h2>The Training Pipeline</h2><ol><li><strong>Pre-training:</strong> Train on massive text data (web, books, code) to predict next tokens</li><li><strong>Supervised Fine-tuning (SFT):</strong> Train on curated instruction-response pairs</li><li><strong>RLHF:</strong> Reinforce from Human Feedback to align with human preferences</li></ol><h2>Key Models</h2><pre><code>Model      | Company    | Parameters | Strength\n-----------+------------+------------+------------------\nGPT-4      | OpenAI     | ~1.8T      | General reasoning\nClaude 3.5 | Anthropic  | Undisclosed| Long context, safety\nGemini Pro | Google     | Undisclosed| Multimodal\nLlama 3    | Meta       | 8B-405B    | Open-source\nMistral    | Mistral AI | 7B-Mixtral | Efficient</code></pre><h2>Key Concepts</h2><ul><li><strong>Context window:</strong> How many tokens the model can process at once</li><li><strong>Temperature:</strong> Controls output randomness</li><li><strong>Tokens:</strong> Subword units (~4 characters per token)</li><li><strong>Hallucination:</strong> When models generate false but plausible text</li></ul><h2>Emergent Abilities</h2><p>As models scale, they gain unexpected abilities: few-shot learning, chain-of-thought reasoning, code generation, and mathematical problem-solving.</p><div class="info-box"><h4>💡 The Scaling Law</h4><p>Performance improves predictably with more data, more parameters, and more compute. This is why companies invest billions in training larger models.</p></div>`,
        quiz: { q: 'What is RLHF?', options: ['Recursive Learning from Heuristics', 'Reinforcement Learning from Human Feedback', 'Random Layer Hierarchical Fusion', 'Regression Learning via Hidden Features'], answer: 1 }
      }
    ]
  },
  {
    id: 'cv', title: 'Computer Vision', difficulty: 'intermediate',
    image: 'assets/cv-icon.png', duration: '6 hours', lessons: 3, progress: 0,
    description: 'Image classification, object detection, segmentation, and GANs.',
    fullDescription: 'Computer Vision enables machines to interpret and understand visual information from the world — images and videos.',
    content: [
      { title: 'Introduction to Computer Vision', time: '15 min', desc: 'How machines see and understand images.',
        body: `<h2>What is Computer Vision?</h2><p>Computer Vision is a field of AI that trains computers to interpret and understand the visual world using digital images and deep learning models.</p><h2>Key Tasks</h2><ul><li><strong>Image Classification:</strong> What is in this image?</li><li><strong>Object Detection:</strong> Where are objects in the image?</li><li><strong>Semantic Segmentation:</strong> Classify every pixel</li><li><strong>Image Generation:</strong> Creating new images (GANs, diffusion models)</li></ul><h2>How Computers See</h2><p>An image is a matrix of numbers. A 256×256 color image is a 256×256×3 tensor (height × width × RGB channels).</p><div class="info-box"><h4>💡 Breakthrough</h4><p>In 2012, AlexNet won ImageNet by a huge margin using deep CNNs — this kicked off the deep learning revolution.</p></div>`,
        quiz: { q: 'How many channels does an RGB image have?', options: ['1', '2', '3', '4'], answer: 2 }
      },
      { title: 'Object Detection', time: '22 min', desc: 'Finding and localizing objects in images with bounding boxes.',
        body: `<h2>What is Object Detection?</h2><p>While image classification answers <em>"what is in this image?"</em>, object detection answers <em>"where are the objects?"</em> by drawing <strong>bounding boxes</strong> around each object.</p><h2>Key Approaches</h2><h3>Two-Stage Detectors</h3><ul><li><strong>R-CNN family:</strong> First propose regions, then classify them</li><li>Faster R-CNN uses a Region Proposal Network (RPN) for speed</li><li>More accurate but slower</li></ul><h3>One-Stage Detectors</h3><ul><li><strong>YOLO</strong> (You Only Look Once): Processes entire image in one pass</li><li><strong>SSD:</strong> Single Shot MultiBox Detector</li><li>Faster, great for real-time applications</li></ul><h2>YOLO Architecture</h2><pre><code>Input Image (416\u00d7416)\n    \u2193\nBackbone CNN (feature extraction)\n    \u2193\nGrid cells (each predicts boxes + classes)\n    \u2193\nNon-Maximum Suppression\n    \u2193\nFinal Detections</code></pre><h2>Metrics</h2><ul><li><strong>IoU</strong> (Intersection over Union): Measures box overlap accuracy</li><li><strong>mAP</strong> (mean Average Precision): Standard detection metric</li></ul><div class="info-box"><h4>💡 Real-World Uses</h4><p>Self-driving cars, security cameras, medical imaging, retail checkout, drone surveillance — object detection is everywhere.</p></div>`,
        quiz: { q: 'What does YOLO stand for?', options: ['Your Own Learning Objective', 'You Only Look Once', 'Yielding Optimal Layer Output', 'Yet One Last Optimization'], answer: 1 }
      },
      { title: 'Image Segmentation', time: '20 min', desc: 'Classifying every pixel in an image for precise understanding.',
        body: `<h2>Beyond Bounding Boxes</h2><p>Image segmentation assigns a <strong>class label to every pixel</strong> in an image, providing much more precise understanding than object detection.</p><h2>Types of Segmentation</h2><h3>Semantic Segmentation</h3><p>Labels every pixel by class (all cars = one color, all roads = another). Doesn't distinguish between individual instances.</p><h3>Instance Segmentation</h3><p>Labels each individual object separately (car #1, car #2, car #3). Combines detection + segmentation.</p><h3>Panoptic Segmentation</h3><p>Combines both: identifies individual objects (cars, people) AND background regions (sky, road).</p><h2>Key Architectures</h2><ul><li><strong>U-Net:</strong> Encoder-decoder with skip connections. Dominant in medical imaging</li><li><strong>Mask R-CNN:</strong> Extends Faster R-CNN with a segmentation branch</li><li><strong>SAM</strong> (Segment Anything Model): Meta's foundation model that can segment any object</li></ul><pre><code>U-Net Architecture:\nEncoder:  Conv \u2192 Pool \u2192 Conv \u2192 Pool \u2192 Bottleneck\n         \u2193          \u2193\n         skip       skip\n         \u2193          \u2193\nDecoder:  UpConv \u2192 Cat \u2192 UpConv \u2192 Cat \u2192 Output Mask</code></pre><div class="info-box"><h4>💡 SAM Revolution</h4><p>Meta's Segment Anything Model (2023) can segment any object in any image with zero training — a foundation model for computer vision.</p></div>`,
        quiz: { q: 'What assigns a class to every pixel?', options: ['Object Detection', 'Classification', 'Semantic Segmentation', 'Feature Extraction'], answer: 2 }
      }
    ]
  },
  {
    id: 'robotics', title: 'AI in Robotics', difficulty: 'advanced',
    image: 'assets/robotics-icon.png', duration: '5 hours', lessons: 3, progress: 0,
    description: 'Reinforcement learning, autonomous systems, and robot perception.',
    fullDescription: 'Explore how AI powers autonomous robots — from self-driving cars to industrial automation and humanoid robots.',
    content: [
      { title: 'AI & Robotics Overview', time: '15 min', desc: 'The intersection of AI and physical systems.',
        body: `<h2>AI in Robotics</h2><p>Robotics combines AI with mechanical engineering to create machines that can interact with the physical world autonomously.</p><h2>Key Areas</h2><ul><li><strong>Perception:</strong> Using computer vision and sensors to understand the environment</li><li><strong>Planning:</strong> Deciding what actions to take</li><li><strong>Control:</strong> Executing movements precisely</li><li><strong>Learning:</strong> Improving through reinforcement learning</li></ul><h2>Applications</h2><ul><li>Self-driving vehicles (Waymo, Tesla)</li><li>Warehouse robots (Amazon)</li><li>Surgical robots (da Vinci)</li><li>Humanoid robots (Boston Dynamics, Figure)</li></ul><div class="info-box"><h4>💡 The Future</h4><p>Foundation models for robotics are emerging — training robots on vast datasets to perform diverse tasks, similar to LLMs for language.</p></div>`,
        quiz: { q: 'Which company makes humanoid robots?', options: ['OpenAI', 'Boston Dynamics', 'DeepMind', 'Anthropic'], answer: 1 }
      },
      { title: 'Reinforcement Learning for Robotics', time: '22 min', desc: 'Teaching robots to act through trial and error.',
        body: `<h2>RL in Robotics</h2><p>Reinforcement Learning enables robots to learn optimal behaviors through <strong>trial and error</strong>, receiving rewards for good actions and penalties for bad ones.</p><h2>Core Concepts</h2><ul><li><strong>State (s):</strong> Current observation (sensor data, camera image)</li><li><strong>Action (a):</strong> What the robot can do (move left, grip, rotate)</li><li><strong>Reward (r):</strong> Feedback signal (positive for success, negative for failure)</li><li><strong>Policy (π):</strong> The strategy mapping states to actions</li></ul><h2>Key Algorithms</h2><ul><li><strong>Q-Learning:</strong> Learn the value of each state-action pair</li><li><strong>Policy Gradient:</strong> Directly optimize the policy</li><li><strong>PPO:</strong> Proximal Policy Optimization — stable, widely used</li><li><strong>SAC:</strong> Soft Actor-Critic — great for continuous control</li></ul><h2>Sim-to-Real Transfer</h2><p>Training robots in the real world is slow and expensive. Instead:</p><ol><li>Train in <strong>simulation</strong> (thousands of times faster)</li><li>Transfer the learned policy to the <strong>real robot</strong></li><li>Fine-tune with real-world data</li></ol><div class="info-box"><h4>💡 Breakthrough</h4><p>DeepMind's AlphaGo used RL to master Go. OpenAI trained robot hands to solve Rubik's cubes. RL is the key to autonomous robot behavior.</p></div>`,
        quiz: { q: 'What is PPO?', options: ['Pre-Processing Output', 'Proximal Policy Optimization', 'Parallel Parameter Optimization', 'Predictive Pattern Operations'], answer: 1 }
      },
      { title: 'Autonomous Vehicles & SLAM', time: '20 min', desc: 'How self-driving cars perceive and navigate the world.',
        body: `<h2>Self-Driving AI Stack</h2><p>Autonomous vehicles require multiple AI systems working together:</p><h2>Perception</h2><ul><li><strong>LiDAR:</strong> 3D point clouds for distance measurement</li><li><strong>Cameras:</strong> Object detection, traffic signs, lane lines</li><li><strong>Radar:</strong> Distance and velocity detection</li><li><strong>Sensor Fusion:</strong> Combining all sensor data for robust perception</li></ul><h2>SLAM — Simultaneous Localization and Mapping</h2><p>SLAM solves two problems simultaneously:</p><ol><li><strong>Where am I?</strong> (Localization)</li><li><strong>What does the world look like?</strong> (Mapping)</li></ol><pre><code>While robot moves:\n  1. Take sensor readings\n  2. Match features to existing map\n  3. Estimate new position\n  4. Update map with new observations\n  5. Loop \u2192 builds complete map</code></pre><h2>Levels of Autonomy</h2><ul><li><strong>Level 0-1:</strong> Human drives, minor assists</li><li><strong>Level 2:</strong> Partial automation (Tesla Autopilot)</li><li><strong>Level 3:</strong> Conditional automation</li><li><strong>Level 4:</strong> Full automation in specific areas (Waymo)</li><li><strong>Level 5:</strong> Full automation everywhere (not yet achieved)</li></ul><div class="info-box"><h4>💡 Current State</h4><p>Waymo operates Level 4 robotaxis in several US cities. Tesla uses vision-only AI. The race to Level 5 continues.</p></div>`,
        quiz: { q: 'What does SLAM stand for?', options: ['Supervised Learning And Mapping', 'Simultaneous Localization And Mapping', 'State-based Linear Action Model', 'Sensor Layer Aggregation Method'], answer: 1 }
      }
    ]
  },
  {
    id: 'ethics', title: 'AI Ethics & Safety', difficulty: 'beginner',
    image: 'assets/ethics-icon.png', duration: '4 hours', lessons: 3, progress: 0,
    description: 'Bias, fairness, safety, regulation, and responsible AI development.',
    fullDescription: 'Understanding the social impact of AI — from algorithmic bias to existential risk. Essential knowledge for every AI practitioner.',
    content: [
      { title: 'Why AI Ethics Matters', time: '15 min', desc: 'The societal impact of AI systems.',
        body: `<h2>The Importance of AI Ethics</h2><p>As AI systems become more powerful and widespread, understanding their ethical implications is crucial.</p><h2>Key Concerns</h2><ul><li><strong>Bias & Fairness:</strong> AI systems can perpetuate and amplify existing biases in training data</li><li><strong>Privacy:</strong> Facial recognition, data collection, surveillance</li><li><strong>Transparency:</strong> "Black box" models are hard to interpret</li><li><strong>Job Displacement:</strong> Automation replacing human workers</li><li><strong>Safety:</strong> Ensuring AI systems behave as intended</li></ul><h2>Principles of Responsible AI</h2><ol><li>Fairness and non-discrimination</li><li>Transparency and explainability</li><li>Privacy and security</li><li>Human oversight and control</li><li>Accountability</li></ol><div class="info-box"><h4>💡 Real Impact</h4><p>Amazon scrapped an AI hiring tool after discovering it was biased against women. This shows why ethical AI development matters.</p></div>`,
        quiz: { q: 'What is a "black box" model?', options: ['A small model', 'A model that is hard to interpret', 'A broken model', 'A visual model'], answer: 1 }
      },
      { title: 'Algorithmic Bias & Fairness', time: '20 min', desc: 'How AI systems can discriminate and how to fix it.',
        body: `<h2>What is AI Bias?</h2><p>AI bias occurs when a model produces <strong>systematically prejudiced results</strong> due to biased training data or flawed assumptions.</p><h2>Real-World Examples</h2><ul><li><strong>Hiring tools:</strong> Amazon's AI favored male candidates because it was trained on historically male-dominated resumes</li><li><strong>Criminal justice:</strong> COMPAS algorithm predicted higher recidivism rates for Black defendants</li><li><strong>Healthcare:</strong> Algorithms given less care to Black patients due to using cost as proxy for illness</li><li><strong>Facial recognition:</strong> Higher error rates for darker-skinned faces and women</li></ul><h2>Sources of Bias</h2><ol><li><strong>Data bias:</strong> Training data doesn't represent the population</li><li><strong>Selection bias:</strong> How data was collected or sampled</li><li><strong>Measurement bias:</strong> Flawed features or proxies</li><li><strong>Algorithmic bias:</strong> Model design choices</li></ol><h2>Mitigation Strategies</h2><ul><li>Diverse and representative training data</li><li>Fairness metrics (demographic parity, equalized odds)</li><li>Bias auditing before deployment</li><li>Human oversight and appeals processes</li></ul><div class="info-box"><h4>💡 Key Principle</h4><p>"AI doesn't eliminate bias — it automates it at scale." Always audit your models for fairness across demographics.</p></div>`,
        quiz: { q: 'What causes most AI bias?', options: ['Bad algorithms', 'Biased training data', 'Slow computers', 'Wrong language'], answer: 1 }
      },
      { title: 'AI Regulation & the Future', time: '18 min', desc: 'Global AI regulation, the EU AI Act, and what\'s ahead.',
        body: `<h2>Why Regulate AI?</h2><p>As AI becomes more powerful, governments worldwide are creating frameworks to ensure safety, fairness, and accountability.</p><h2>EU AI Act (2024)</h2><p>The world's first comprehensive AI law categorizes AI systems by risk:</p><ul><li><strong>Unacceptable risk:</strong> Banned (social scoring, manipulative AI)</li><li><strong>High risk:</strong> Strict requirements (healthcare, hiring, law enforcement)</li><li><strong>Limited risk:</strong> Transparency obligations (chatbots must reveal they're AI)</li><li><strong>Minimal risk:</strong> No restrictions (spam filters, games)</li></ul><h2>Global Approaches</h2><ul><li><strong>US:</strong> Executive orders, sector-specific guidelines</li><li><strong>China:</strong> Regulations on generative AI, deepfakes</li><li><strong>UK:</strong> Pro-innovation approach, sector-led regulation</li></ul><h2>AI Safety</h2><ul><li><strong>Alignment:</strong> Ensuring AI goals match human values</li><li><strong>Constitutional AI:</strong> Anthropic's approach to training helpful, harmless AI</li><li><strong>Red teaming:</strong> Adversarial testing to find vulnerabilities</li><li><strong>AI governance:</strong> Organizational policies for responsible AI use</li></ul><div class="info-box"><h4>💡 The Debate</h4><p>Balancing innovation with safety is the central challenge. Too much regulation stifles progress; too little risks harm. The conversation continues.</p></div>`,
        quiz: { q: 'Which was the first comprehensive AI law?', options: ['US AI Bill', 'EU AI Act', 'China AI Rules', 'UK AI Framework'], answer: 1 }
      }
    ]
  },
  {
    id: 'aitools', title: 'AI Tools & Platforms', difficulty: 'beginner',
    image: 'assets/aitools-icon.png', duration: '6 hours', lessons: 8, progress: 0,
    description: 'Master Claude, ChatGPT, Supabase, Hugging Face, and essential AI developer tools.',
    fullDescription: 'A complete guide to the most important AI tools and platforms every developer and learner should know — from LLM APIs to backend services.',
    content: [
      { title: 'Claude by Anthropic', time: '20 min', desc: 'Understanding Claude — capabilities, API, and best practices.',
        body: `<h2>What is Claude?</h2><p><strong>Claude</strong> is an AI assistant built by <strong>Anthropic</strong>, a safety-focused AI company. Claude is designed to be helpful, harmless, and honest.</p><h2>Key Features</h2><ul><li><strong>Long Context:</strong> Claude can process up to 200K tokens — entire books and codebases</li><li><strong>Code Generation:</strong> Write, debug, and explain code in any language</li><li><strong>Analysis:</strong> Analyze documents, data, and complex problems</li><li><strong>Creative Writing:</strong> Generate articles, stories, and marketing copy</li><li><strong>Vision:</strong> Understand and analyze images</li></ul><h2>Claude Models</h2><pre><code>Model            | Best For
-----------------+---------------------------
Claude 4 Opus    | Complex reasoning, research
Claude 4 Sonnet  | Balanced speed + quality
Claude 4 Haiku   | Fast, lightweight tasks</code></pre><h2>Using the API</h2><pre><code>import anthropic

client = anthropic.Anthropic(api_key="your-key")
message = client.messages.create(
    model="claude-sonnet-4-20250514",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Explain transformers"}]
)
print(message.content[0].text)</code></pre><div class="info-box"><h4>💡 Why Claude?</h4><p>Claude excels at nuanced reasoning, following complex instructions, and maintaining safety. It's particularly strong at coding and analysis tasks.</p></div>`,
        quiz: { q: 'What company built Claude?', options: ['OpenAI', 'Google', 'Anthropic', 'Meta'], answer: 2 }
      },
      { title: 'ChatGPT & OpenAI API', time: '20 min', desc: 'OpenAI\'s GPT models, DALL-E, and the developer API.',
        body: `<h2>ChatGPT & OpenAI</h2><p><strong>ChatGPT</strong> by <strong>OpenAI</strong> popularized conversational AI and brought LLMs to the mainstream in late 2022.</p><h2>OpenAI Products</h2><ul><li><strong>ChatGPT:</strong> Conversational AI interface (free + Plus tier)</li><li><strong>GPT-4:</strong> Most capable language model</li><li><strong>DALL-E:</strong> Text-to-image generation</li><li><strong>Whisper:</strong> Speech-to-text transcription</li><li><strong>Codex:</strong> Code generation (powers GitHub Copilot)</li></ul><h2>The API</h2><pre><code>from openai import OpenAI

client = OpenAI(api_key="your-key")
response = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "Hello!"}]
)
print(response.choices[0].message.content)</code></pre><h2>Key Concepts</h2><ul><li><strong>Tokens:</strong> Units of text (\u2248 4 chars per token)</li><li><strong>Temperature:</strong> Controls randomness (0 = deterministic, 1 = creative)</li><li><strong>System Prompt:</strong> Sets the AI's behavior and personality</li></ul><div class="info-box"><h4>💡 Tip</h4><p>Use the playground at platform.openai.com to experiment with different models and settings before writing code.</p></div>`,
        quiz: { q: 'What does Temperature control in GPT?', options: ['Speed', 'Accuracy', 'Randomness', 'Length'], answer: 2 }
      },
      { title: 'Google Gemini', time: '18 min', desc: 'Google\'s multimodal AI model and its capabilities.',
        body: `<h2>Google Gemini</h2><p><strong>Gemini</strong> is Google DeepMind's most capable AI model family, designed to be natively <strong>multimodal</strong> — understanding text, images, audio, video, and code simultaneously.</p><h2>Model Tiers</h2><ul><li><strong>Gemini Ultra:</strong> Most capable, for complex tasks</li><li><strong>Gemini Pro:</strong> Balanced performance</li><li><strong>Gemini Flash:</strong> Fast and efficient for high-volume tasks</li></ul><h2>Multimodal Capabilities</h2><p>Unlike text-only models, Gemini can:</p><ul><li>Understand and describe images and videos</li><li>Process audio and speech</li><li>Reason across multiple modalities simultaneously</li><li>Generate code from screenshots of UIs</li></ul><h2>Google AI Studio</h2><p>Google provides a free web-based tool to experiment with Gemini models:</p><pre><code>import google.generativeai as genai

genai.configure(api_key="your-key")
model = genai.GenerativeModel('gemini-pro')
response = model.generate_content("Explain quantum computing")
print(response.text)</code></pre><div class="info-box"><h4>💡 Key Advantage</h4><p>Gemini's native multimodality means it was trained on text, image, and audio together — not bolted on separately like some competitors.</p></div>`,
        quiz: { q: 'What makes Gemini unique?', options: ['Speed', 'Native multimodality', 'Price', 'Size'], answer: 1 }
      },
      { title: 'Supabase — Backend for AI Apps', time: '22 min', desc: 'Build full-stack AI applications with Supabase as your backend.',
        body: `<h2>What is Supabase?</h2><p><strong>Supabase</strong> is an open-source alternative to Firebase. It provides everything you need to build a backend:</p><ul><li><strong>PostgreSQL Database:</strong> Powerful relational database</li><li><strong>Authentication:</strong> Email, social login, magic links</li><li><strong>Storage:</strong> File uploads and management</li><li><strong>Edge Functions:</strong> Serverless backend logic</li><li><strong>Realtime:</strong> Live subscriptions to data changes</li><li><strong>Vector Support:</strong> Store and search embeddings for AI apps</li></ul><h2>Why Supabase for AI?</h2><p>Supabase is perfect for AI applications because:</p><ul><li>pgvector extension for storing AI embeddings</li><li>Edge Functions can call AI APIs (OpenAI, Anthropic)</li><li>Row Level Security protects user data</li><li>Realtime subscriptions for live AI chat</li></ul><h2>Quick Start</h2><pre><code>import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  'https://your-project.supabase.co',
  'your-anon-key'
)

// Query data
const { data } = await supabase
  .from('users')
  .select('*')

// Insert data
await supabase
  .from('messages')
  .insert({ content: 'Hello!', user_id: userId })</code></pre><h2>Row Level Security</h2><p>RLS ensures users can only access their own data:</p><pre><code>CREATE POLICY "Users see own data" ON messages
  FOR SELECT USING (auth.uid() = user_id);</code></pre><div class="info-box"><h4>💡 Fun Fact</h4><p>This very app (NeuralAcademy) uses Supabase for its backend! Your progress, bookmarks, and chat history are stored in Supabase.</p></div>`,
        quiz: { q: 'What database does Supabase use?', options: ['MongoDB', 'MySQL', 'PostgreSQL', 'SQLite'], answer: 2 }
      },
      { title: 'Hugging Face — The AI Hub', time: '18 min', desc: 'Models, datasets, and the Transformers library.',
        body: `<h2>What is Hugging Face?</h2><p><strong>Hugging Face</strong> is the GitHub of AI — a platform hosting 500K+ pre-trained models, 100K+ datasets, and the most popular ML libraries.</p><h2>Key Products</h2><ul><li><strong>Model Hub:</strong> Browse and download pre-trained models</li><li><strong>Datasets:</strong> Curated datasets for every ML task</li><li><strong>Transformers Library:</strong> Easy-to-use API for state-of-the-art models</li><li><strong>Spaces:</strong> Host ML demos for free</li><li><strong>Inference API:</strong> Run models without infrastructure</li></ul><h2>Using Transformers</h2><pre><code>from transformers import pipeline

# Sentiment analysis
classifier = pipeline("sentiment-analysis")
result = classifier("I love learning AI!")
# [{'label': 'POSITIVE', 'score': 0.9998}]

# Text generation
generator = pipeline("text-generation", model="gpt2")
text = generator("AI will change", max_length=50)

# Image classification
classifier = pipeline("image-classification")
result = classifier("photo.jpg")</code></pre><div class="info-box"><h4>💡 Pro Tip</h4><p>Use Hugging Face Spaces to deploy your ML models as web apps for free — perfect for portfolios and demos.</p></div>`,
        quiz: { q: 'How many models does Hugging Face host?', options: ['1,000+', '50,000+', '500,000+', '5,000+'], answer: 2 }
      },
      { title: 'LangChain & AI Development', time: '20 min', desc: 'Building AI applications with LangChain framework.',
        body: `<h2>What is LangChain?</h2><p><strong>LangChain</strong> is a framework for building applications powered by language models. It provides tools to chain multiple AI capabilities together.</p><h2>Core Concepts</h2><ul><li><strong>Chains:</strong> Sequence of calls to LLMs, tools, or data</li><li><strong>Agents:</strong> LLMs that decide which tools to use</li><li><strong>Memory:</strong> Maintain conversation history</li><li><strong>RAG:</strong> Retrieval-Augmented Generation — query your own documents</li><li><strong>Tools:</strong> Give LLMs access to APIs, databases, search</li></ul><h2>RAG Pipeline</h2><pre><code># Simplified RAG flow:
1. Load documents (PDF, web, DB)
2. Split into chunks
3. Create embeddings (vectors)
4. Store in vector database
5. User asks a question
6. Find relevant chunks
7. Send chunks + question to LLM
8. Return grounded answer</code></pre><h2>Alternatives</h2><ul><li><strong>LlamaIndex:</strong> Focused on data indexing and retrieval</li><li><strong>CrewAI:</strong> Multi-agent AI frameworks</li><li><strong>Vercel AI SDK:</strong> Frontend-focused AI toolkit</li></ul><div class="info-box"><h4>💡 When to Use</h4><p>Use LangChain when you need to build complex AI workflows — chatbots with memory, document Q&A, or AI agents that use tools.</p></div>`,
        quiz: { q: 'What does RAG stand for?', options: ['Random AI Generation', 'Retrieval-Augmented Generation', 'Recursive Algorithm Graph', 'Rapid AI Gateway'], answer: 1 }
      },
      { title: 'GitHub Copilot & AI Coding', time: '15 min', desc: 'AI-powered code assistants that supercharge development.',
        body: `<h2>AI Coding Assistants</h2><p>AI is transforming how we write code. These tools act as intelligent pair programmers.</p><h2>Top AI Coding Tools</h2><ul><li><strong>GitHub Copilot:</strong> AI pair programmer by GitHub + OpenAI. Suggests code as you type in VS Code</li><li><strong>Cursor:</strong> AI-native code editor with deep codebase understanding</li><li><strong>Claude Code:</strong> Anthropic's agentic coding tool for terminal</li><li><strong>Amazon CodeWhisperer:</strong> Free AI coding from AWS</li><li><strong>Replit AI:</strong> AI-assisted coding in the browser</li></ul><h2>How They Work</h2><ol><li>You write a comment or start typing code</li><li>AI analyzes context (current file, imports, patterns)</li><li>Suggests completions, functions, or entire files</li><li>You accept, modify, or reject suggestions</li></ol><h2>Best Practices</h2><ul><li>Write clear comments to guide suggestions</li><li>Always review generated code</li><li>Use for boilerplate, tests, and repetitive patterns</li><li>Don't blindly trust — understand what the code does</li></ul><div class="info-box"><h4>💡 Impact</h4><p>Studies show developers using AI coding tools are 55% faster and report higher satisfaction. But code quality still requires human review.</p></div>`,
        quiz: { q: 'Which company created GitHub Copilot?', options: ['Google', 'GitHub + OpenAI', 'Anthropic', 'Microsoft'], answer: 1 }
      },
      { title: 'AI Infrastructure & Deployment', time: '20 min', desc: 'Vercel, Replicate, and deploying AI applications.',
        body: `<h2>Deploying AI Applications</h2><p>Building AI models is one thing — deploying them for users is another. Here are the key platforms:</p><h2>Deployment Platforms</h2><ul><li><strong>Vercel:</strong> Deploy Next.js apps with AI SDK integration. Supports streaming responses</li><li><strong>Replicate:</strong> Run open-source ML models via API. No GPU setup needed</li><li><strong>Modal:</strong> Run Python functions on cloud GPUs. Great for fine-tuning</li><li><strong>Railway:</strong> Deploy any backend with databases</li><li><strong>Fly.io:</strong> Edge computing platform</li></ul><h2>Vector Databases</h2><p>Essential for AI apps that need semantic search:</p><ul><li><strong>Pinecone:</strong> Managed vector database</li><li><strong>Weaviate:</strong> Open-source vector search</li><li><strong>Chroma:</strong> Lightweight, open-source</li><li><strong>Supabase pgvector:</strong> Vectors inside PostgreSQL</li></ul><h2>MLOps Pipeline</h2><pre><code>Train Model → Package → Deploy → Monitor → Retrain
   ↑                                          ↓
   └──────── Feedback Loop ←─────────────────┘</code></pre><div class="info-box"><h4>💡 Start Simple</h4><p>Use managed APIs (OpenAI, Anthropic) first. Only self-host models when you need cost savings at scale or data privacy.</p></div>`,
        quiz: { q: 'What is a vector database used for?', options: ['SQL queries', 'Semantic search', 'Image storage', 'User auth'], answer: 1 }
      }
    ]
  },
  {
    id: 'genai', title: 'Generative AI', difficulty: 'intermediate',
    image: 'assets/genai-icon.png', duration: '7 hours', lessons: 8, progress: 0,
    description: 'Image generation, text-to-video, music AI, and the creative AI revolution.',
    fullDescription: 'Explore how AI creates new content — from DALL-E and Stable Diffusion to Sora and AI music. Understand the technology powering the generative AI revolution.',
    content: [
      { title: 'Introduction to Generative AI', time: '18 min', desc: 'What is generative AI and why it\'s transforming everything.',
        body: `<h2>What is Generative AI?</h2><p><strong>Generative AI</strong> refers to AI systems that can create new content — text, images, audio, video, and code — that didn't exist before.</p><h2>The Generative AI Landscape</h2><ul><li><strong>Text:</strong> ChatGPT, Claude, Gemini — writing, coding, analysis</li><li><strong>Images:</strong> DALL-E 3, Midjourney, Stable Diffusion</li><li><strong>Video:</strong> Sora (OpenAI), Runway Gen-3</li><li><strong>Audio:</strong> ElevenLabs (voice), Suno (music)</li><li><strong>Code:</strong> GitHub Copilot, Cursor, Claude Code</li><li><strong>3D:</strong> Point-E, GET3D for 3D model generation</li></ul><h2>How It Works</h2><p>Most generative AI is built on one of these architectures:</p><ul><li><strong>Transformers:</strong> Power LLMs for text generation</li><li><strong>Diffusion Models:</strong> Power image/video generation</li><li><strong>GANs:</strong> Generate realistic images through adversarial training</li><li><strong>VAEs:</strong> Variational Autoencoders for controlled generation</li></ul><div class="info-box"><h4>💡 The Scale</h4><p>Generative AI is projected to be a $1.3 trillion market by 2032. It's the fastest-growing technology sector in history.</p></div>`,
        quiz: { q: 'Which architecture powers image generation?', options: ['RNN', 'CNN', 'Diffusion Models', 'KNN'], answer: 2 }
      },
      { title: 'Prompt Engineering Mastery', time: '22 min', desc: 'The art and science of getting the best results from AI.',
        body: `<h2>What is Prompt Engineering?</h2><p>Prompt engineering is the practice of designing inputs to get optimal outputs from AI models. It's become a critical skill in the AI era.</p><h2>Key Techniques</h2><h3>1. Zero-Shot Prompting</h3><p>Ask directly without examples:</p><pre><code>"Classify this review as positive or negative: 
'The food was amazing!'"</code></pre><h3>2. Few-Shot Prompting</h3><p>Provide examples first:</p><pre><code>"Review: 'Great service!' → Positive
Review: 'Terrible wait.' → Negative
Review: 'Best pizza ever!' → "</code></pre><h3>3. Chain-of-Thought</h3><p>Ask the model to reason step by step:</p><pre><code>"Solve this step by step:
If a train travels 120km in 2 hours, 
what is its speed? Think through each step."</code></pre><h3>4. System Prompts</h3><p>Set context and behavior rules for consistent outputs.</p><h2>Best Practices</h2><ul><li>Be specific and clear about what you want</li><li>Provide context and constraints</li><li>Use structured output formats (JSON, XML)</li><li>Iterate and refine your prompts</li></ul><div class="info-box"><h4>💡 Pro Tip</h4><p>The best prompt engineers think like product designers — they consider edge cases, define success criteria, and test systematically.</p></div>`,
        quiz: { q: 'What asks the model to reason step by step?', options: ['Zero-shot', 'Few-shot', 'Chain-of-thought', 'Fine-tuning'], answer: 2 }
      },
      { title: 'Image Generation Deep Dive', time: '20 min', desc: 'DALL-E, Midjourney, Stable Diffusion — how they work.',
        body: `<h2>AI Image Generation</h2><p>AI can now create photorealistic images from text descriptions. This technology is based on <strong>diffusion models</strong>.</p><h2>How Diffusion Models Work</h2><ol><li><strong>Forward process:</strong> Gradually add noise to an image until it becomes pure noise</li><li><strong>Reverse process:</strong> Train a neural network to remove noise step by step</li><li><strong>Generation:</strong> Start from random noise and denoise to create an image</li></ol><h2>Key Platforms</h2><ul><li><strong>DALL-E 3</strong> (OpenAI): Integrated with ChatGPT, excellent at following prompts</li><li><strong>Midjourney:</strong> Known for artistic, aesthetic outputs</li><li><strong>Stable Diffusion:</strong> Open-source, runs locally, highly customizable</li><li><strong>Adobe Firefly:</strong> Commercially safe, trained on licensed content</li></ul><h2>Stable Diffusion Architecture</h2><pre><code>Text → CLIP Encoder → Latent Space ← Noise
                         ↓
                    U-Net Denoising
                         ↓
                    VAE Decoder
                         ↓
                    Final Image</code></pre><div class="info-box"><h4>💡 Open Source Power</h4><p>Stable Diffusion being open-source created an entire ecosystem — LoRA fine-tuning, ControlNet for precise control, and ComfyUI for visual workflows.</p></div>`,
        quiz: { q: 'What process do diffusion models use?', options: ['Forward + backward pass', 'Noise addition + removal', 'Encoding + decoding', 'All of the above'], answer: 3 }
      }
    ]
  }
];

const glossaryTerms = [
  { term: 'Artificial Intelligence (AI)', definition: 'The simulation of human intelligence in machines that are programmed to think and learn.' },
  { term: 'Machine Learning (ML)', definition: 'A subset of AI where systems learn from data to improve performance without explicit programming.' },
  { term: 'Deep Learning', definition: 'A subset of ML using neural networks with many layers to learn complex patterns.' },
  { term: 'Neural Network', definition: 'A computing system inspired by biological neurons, consisting of interconnected nodes in layers.' },
  { term: 'Supervised Learning', definition: 'ML approach using labeled training data to learn input-output mappings.' },
  { term: 'Unsupervised Learning', definition: 'ML approach finding hidden patterns in data without labeled examples.' },
  { term: 'Reinforcement Learning', definition: 'Learning paradigm where an agent learns by interacting with an environment and receiving rewards.' },
  { term: 'Gradient Descent', definition: 'Optimization algorithm that iteratively adjusts parameters to minimize a loss function.' },
  { term: 'Backpropagation', definition: 'Algorithm for computing gradients in neural networks using the chain rule of calculus.' },
  { term: 'Convolutional Neural Network (CNN)', definition: 'Neural network designed for processing grid-like data such as images.' },
  { term: 'Recurrent Neural Network (RNN)', definition: 'Neural network with connections forming cycles, designed for sequential data.' },
  { term: 'Transformer', definition: 'Architecture using self-attention mechanisms, powering modern language models like GPT.' },
  { term: 'Attention Mechanism', definition: 'Technique allowing models to focus on relevant parts of input when producing output.' },
  { term: 'Natural Language Processing (NLP)', definition: 'AI field focused on interaction between computers and human language.' },
  { term: 'Computer Vision', definition: 'AI field enabling machines to interpret and understand visual information.' },
  { term: 'Generative AI', definition: 'AI systems that can create new content — text, images, audio, video, and code.' },
  { term: 'Large Language Model (LLM)', definition: 'Neural network trained on vast text data to understand and generate human-like language.' },
  { term: 'Transfer Learning', definition: 'Technique of applying knowledge from one task to improve performance on a related task.' },
  { term: 'Overfitting', definition: 'When a model performs well on training data but poorly on unseen data.' },
  { term: 'Underfitting', definition: 'When a model is too simple to capture the underlying pattern in data.' },
  { term: 'Epoch', definition: 'One complete pass through the entire training dataset.' },
  { term: 'Batch Size', definition: 'Number of training examples used in one iteration of gradient descent.' },
  { term: 'Learning Rate', definition: 'Hyperparameter controlling the step size during weight updates.' },
  { term: 'Loss Function', definition: 'Function measuring how far model predictions are from actual values.' },
  { term: 'Activation Function', definition: 'Non-linear function applied to neuron output (ReLU, sigmoid, etc.).' },
  { term: 'GAN (Generative Adversarial Network)', definition: 'Two neural networks competing — a generator creates data, a discriminator evaluates it.' },
  { term: 'Diffusion Model', definition: 'Generative model that learns to reverse a noise-adding process to create data.' },
  { term: 'Embedding', definition: 'Dense vector representation of data (words, images) capturing semantic meaning.' },
  { term: 'Fine-Tuning', definition: 'Adapting a pre-trained model to a specific task with additional training.' },
  { term: 'Prompt Engineering', definition: 'Designing input prompts to get optimal outputs from AI models.' },
  { term: 'Tokenization', definition: 'Breaking text into smaller units (tokens) for processing by NLP models.' },
  { term: 'Hallucination', definition: 'When an AI model generates plausible-sounding but factually incorrect information.' },
  { term: 'RLHF', definition: 'Reinforcement Learning from Human Feedback — training AI using human preference data.' },
  { term: 'GPU', definition: 'Graphics Processing Unit — hardware accelerator essential for training deep learning models.' },
  { term: 'Inference', definition: 'Using a trained model to make predictions on new data.' },
  { term: 'Hyperparameter', definition: 'Configuration value set before training (learning rate, batch size, etc.).' },
  { term: 'Claude', definition: 'AI assistant by Anthropic, designed to be helpful, harmless, and honest. Known for long context and reasoning.' },
  { term: 'ChatGPT', definition: 'OpenAI\'s conversational AI that popularized LLMs in 2022. Powered by GPT-4.' },
  { term: 'Gemini', definition: 'Google DeepMind\'s natively multimodal AI model family (Ultra, Pro, Flash).' },
  { term: 'Supabase', definition: 'Open-source Firebase alternative providing PostgreSQL database, auth, storage, and realtime subscriptions.' },
  { term: 'Hugging Face', definition: 'The GitHub of AI — platform hosting 500K+ models, datasets, and the Transformers library.' },
  { term: 'LangChain', definition: 'Framework for building applications powered by LLMs with chains, agents, memory, and RAG.' },
  { term: 'RAG', definition: 'Retrieval-Augmented Generation — combining LLMs with external knowledge retrieval for grounded answers.' },
  { term: 'Vector Database', definition: 'Database optimized for storing and searching high-dimensional vectors (embeddings) for semantic search.' },
  { term: 'Stable Diffusion', definition: 'Open-source text-to-image model using latent diffusion. Highly customizable and runs locally.' },
  { term: 'DALL-E', definition: 'OpenAI\'s text-to-image model. DALL-E 3 is integrated with ChatGPT.' },
  { term: 'Midjourney', definition: 'AI image generation tool known for artistic, high-quality aesthetic outputs.' },
  { term: 'GitHub Copilot', definition: 'AI pair programmer by GitHub + OpenAI that suggests code as you type.' },
  { term: 'MLOps', definition: 'Practices for deploying and maintaining ML models in production reliably and efficiently.' },
  { term: 'Prompt Engineering', definition: 'The art of designing inputs to get optimal, consistent outputs from AI models.' },
  { term: 'Temperature', definition: 'Parameter controlling randomness in AI outputs. Lower = more deterministic, higher = more creative.' },
  { term: 'Context Window', definition: 'Maximum number of tokens an AI model can process at once. Claude supports up to 200K tokens.' },
  { term: 'Agentic AI', definition: 'AI systems that can autonomously plan, use tools, and complete multi-step tasks.' },
];

const resources = [
  { type: 'books', title: 'Deep Learning by Goodfellow', desc: 'The definitive textbook on deep learning theory and practice.', icon: '📚', link: '#' },
  { type: 'books', title: 'Hands-On ML with Scikit-Learn', desc: 'Practical ML with Python — perfect for beginners.', icon: '📚', link: '#' },
  { type: 'books', title: 'AI: A Modern Approach', desc: 'Comprehensive AI textbook by Stuart Russell & Peter Norvig.', icon: '📚', link: '#' },
  { type: 'books', title: 'Build a Large Language Model', desc: 'Practical guide to building LLMs from scratch by Sebastian Raschka.', icon: '📚', link: '#' },
  { type: 'courses', title: 'Andrew Ng — Machine Learning', desc: 'The legendary Stanford ML course on Coursera.', icon: '🎓', link: '#' },
  { type: 'courses', title: 'fast.ai — Practical Deep Learning', desc: 'Top-down approach to deep learning. Free and excellent.', icon: '🎓', link: '#' },
  { type: 'courses', title: 'CS231n — CNNs for Visual Recognition', desc: 'Stanford course on computer vision and CNNs.', icon: '🎓', link: '#' },
  { type: 'courses', title: 'Anthropic Prompt Engineering', desc: 'Official guide to getting the best results from Claude.', icon: '🎓', link: '#' },
  { type: 'tools', title: 'Claude (Anthropic)', desc: 'AI assistant with 200K context window. Excellent for analysis and coding.', icon: '🤖', link: 'https://claude.ai' },
  { type: 'tools', title: 'ChatGPT (OpenAI)', desc: 'The most popular AI chatbot. Free tier available.', icon: '🤖', link: 'https://chat.openai.com' },
  { type: 'tools', title: 'Supabase', desc: 'Open-source backend with PostgreSQL, auth, and vector support.', icon: '⚡', link: 'https://supabase.com' },
  { type: 'tools', title: 'Hugging Face', desc: 'Hub for 500K+ pre-trained models, datasets, and ML tools.', icon: '🤗', link: 'https://huggingface.co' },
  { type: 'tools', title: 'PyTorch', desc: 'Most popular deep learning framework for research and production.', icon: '🔧', link: '#' },
  { type: 'tools', title: 'Google Colab', desc: 'Free cloud-based Jupyter notebooks with GPU access.', icon: '🔧', link: 'https://colab.research.google.com' },
  { type: 'tools', title: 'LangChain', desc: 'Framework for building LLM-powered applications with chains and agents.', icon: '🔗', link: '#' },
  { type: 'tools', title: 'Cursor', desc: 'AI-native code editor with deep codebase understanding.', icon: '💻', link: 'https://cursor.com' },
  { type: 'tools', title: 'Replicate', desc: 'Run open-source ML models via API. No GPU setup needed.', icon: '🔁', link: 'https://replicate.com' },
  { type: 'tools', title: 'Midjourney', desc: 'AI image generation known for stunning artistic outputs.', icon: '🎨', link: '#' },
  { type: 'papers', title: 'Attention Is All You Need', desc: 'The transformer paper that changed everything (2017).', icon: '📄', link: '#' },
  { type: 'papers', title: 'ImageNet Classification with Deep CNNs', desc: 'AlexNet paper that started the deep learning revolution.', icon: '📄', link: '#' },
  { type: 'papers', title: 'BERT: Pre-training of Transformers', desc: 'Bidirectional transformer pre-training for NLP tasks.', icon: '📄', link: '#' },
  { type: 'papers', title: 'Denoising Diffusion Probabilistic Models', desc: 'The foundational paper behind modern image generation AI.', icon: '📄', link: '#' },
  { type: 'papers', title: 'Constitutional AI (Anthropic)', desc: 'How Claude is trained to be helpful, harmless, and honest.', icon: '📄', link: '#' },
];

// ── CHATBOT KNOWLEDGE ──
const chatResponses = {
  'machine learning': 'Machine Learning is a subset of AI where systems learn from data. Instead of being explicitly programmed, ML algorithms build models from training data to make predictions. The three main types are:\n\n• **Supervised Learning** — learns from labeled data\n• **Unsupervised Learning** — finds patterns in unlabeled data\n• **Reinforcement Learning** — learns through trial and error\n\nWant me to explain any of these in detail?',
  'deep learning': 'Deep Learning is a subset of ML that uses neural networks with many layers (hence "deep"). It excels at:\n\n• Image recognition (CNNs)\n• Language understanding (Transformers)\n• Speech recognition\n• Generative AI (GANs, Diffusion Models)\n\nThe key innovation is that deep networks can automatically learn hierarchical features from raw data — no manual feature engineering needed!',
  'neural network': 'A Neural Network is a computing system inspired by the brain. It consists of:\n\n• **Input Layer** — receives data\n• **Hidden Layers** — process and transform data\n• **Output Layer** — produces predictions\n\nEach neuron computes: output = activation(Σ(weight × input) + bias)\n\nCommon activation functions: ReLU, Sigmoid, Tanh, Softmax.',
  'transformer': 'The Transformer architecture (introduced in "Attention Is All You Need", 2017) revolutionized NLP and AI. Key features:\n\n• **Self-Attention** — weighs importance of different parts of input\n• **Parallel Processing** — unlike RNNs, processes all tokens simultaneously\n• **Scalability** — scales to billions of parameters\n\nIt powers GPT, BERT, Claude, Gemini, and virtually all modern LLMs!',
  'ai vs ml': 'Great question! Here\'s the relationship:\n\n• **AI** (Artificial Intelligence) — The broadest term. Any technique that enables machines to mimic human intelligence.\n\n• **ML** (Machine Learning) — A subset of AI. Systems that learn from data.\n\n• **Deep Learning** — A subset of ML. Uses multi-layered neural networks.\n\nThink of it as: AI ⊃ ML ⊃ Deep Learning',
  'nlp': 'Natural Language Processing (NLP) enables computers to understand human language. Key areas:\n\n• **Text Classification** — sentiment analysis, spam detection\n• **Machine Translation** — Google Translate\n• **Named Entity Recognition** — finding names, dates, locations\n• **Question Answering** — chatbots, search\n• **Text Generation** — LLMs like GPT\n\nModern NLP is dominated by Transformer-based models.',
  'computer vision': 'Computer Vision teaches machines to "see." Key tasks:\n\n• **Image Classification** — What\'s in this image?\n• **Object Detection** — Where are objects? (YOLO, R-CNN)\n• **Segmentation** — Classify each pixel\n• **Image Generation** — Creating images (DALL-E, Stable Diffusion)\n\nCNNs and Vision Transformers (ViT) are the backbone architectures.',
  'getting started': 'Here\'s a roadmap to start learning AI:\n\n1. **Math Foundations** — Linear algebra, calculus, probability\n2. **Python Programming** — NumPy, Pandas, Matplotlib\n3. **Machine Learning** — Start with Scikit-learn\n4. **Deep Learning** — PyTorch or TensorFlow\n5. **Specialization** — Choose NLP, Computer Vision, or RL\n\n📚 Best free resources:\n• fast.ai (practical deep learning)\n• Andrew Ng\'s ML course (Coursera)\n• 3Blue1Brown (visual math)\n\nStart with our Machine Learning path right here! 🚀',
  'gan': 'GANs (Generative Adversarial Networks) consist of two competing neural networks:\n\n• **Generator** — Creates fake data\n• **Discriminator** — Tries to distinguish real from fake\n\nThey train together in a minimax game. The generator learns to create increasingly realistic outputs.\n\nApplications: image generation, style transfer, data augmentation, super-resolution.',
  'cnn': 'Convolutional Neural Networks (CNNs) are designed for visual data. Key layers:\n\n• **Convolutional Layer** — Applies filters to detect features (edges, textures)\n• **Pooling Layer** — Reduces spatial dimensions\n• **Fully Connected Layer** — Final classification\n\nFamous architectures: LeNet, AlexNet, VGG, ResNet, EfficientNet.',
  'llm': 'Large Language Models (LLMs) are massive neural networks trained on enormous text datasets. Examples:\n\n• GPT-4 (OpenAI)\n• Claude (Anthropic)\n• Gemini (Google)\n• Llama (Meta)\n\nThey understand and generate human-like text. Key techniques:\n• Pre-training on vast text corpora\n• Fine-tuning for specific tasks\n• RLHF (Reinforcement Learning from Human Feedback)\n• Prompt engineering',
  'overfitting': 'Overfitting occurs when a model memorizes training data instead of learning general patterns. Signs:\n\n• High training accuracy, low test accuracy\n• Model performs poorly on new data\n\nSolutions:\n• More training data\n• Regularization (L1/L2, dropout)\n• Early stopping\n• Data augmentation\n• Simpler model architecture',
  'reinforcement learning': 'Reinforcement Learning (RL) is learning through interaction:\n\n• An **agent** takes **actions** in an **environment**\n• Receives **rewards** or **penalties**\n• Goal: maximize cumulative reward\n\nKey concepts:\n• Policy — strategy for choosing actions\n• Value function — expected future reward\n• Q-learning — learning action values\n\nApplications: game AI (AlphaGo), robotics, autonomous driving.',
  'claude': '**Claude** is an AI assistant by **Anthropic**. Key features:\n\n• 📏 **200K token context** — process entire books/codebases\n• 🧠 **Strong reasoning** — excels at complex analysis\n• 💻 **Code generation** — write, debug, and explain code\n• 👁️ **Vision** — understand images and diagrams\n• 🛡️ **Safety-focused** — trained with Constitutional AI\n\nModels: Claude 4 Opus (powerful), Sonnet (balanced), Haiku (fast)\n\nAPI: anthropic.com | Chat: claude.ai',
  'chatgpt': '**ChatGPT** by **OpenAI** is the AI chatbot that went viral in 2022. Key info:\n\n• Powered by **GPT-4** (latest model)\n• 🆓 Free tier available + ChatGPT Plus ($20/mo)\n• 🔌 Plugins and GPTs for custom tools\n• 🎨 **DALL-E** integration for images\n• 💻 **Code Interpreter** for running Python\n\nAPI: platform.openai.com\nChat: chat.openai.com',
  'gemini': '**Gemini** is Google DeepMind\'s AI model family. Unique features:\n\n• 🌐 **Natively multimodal** — text + images + audio + video\n• ⚡ **Gemini Flash** — fast and cheap for high-volume\n• 🧪 **Google AI Studio** — free experimentation\n• 📱 Built into Google products (Search, Android)\n\nModels: Ultra (powerful), Pro (balanced), Flash (fast)\nAccess: ai.google.dev',
  'supabase': '**Supabase** is an open-source Firebase alternative:\n\n• 🐘 **PostgreSQL** database\n• 🔐 **Authentication** — email, Google, GitHub login\n• 📁 **Storage** — file uploads\n• ⚡ **Realtime** — live subscriptions\n• 🔍 **pgvector** — store AI embeddings\n• 🌐 **Edge Functions** — serverless backend\n\n💡 Perfect for AI apps! This very app uses Supabase.\n\nGet started: supabase.com',
  'hugging face': '**Hugging Face** 🤗 is the GitHub of AI:\n\n• 500K+ pre-trained **models**\n• 100K+ curated **datasets**\n• 📚 **Transformers** library — state-of-the-art models\n• 🚀 **Spaces** — host ML demos free\n• 🔌 **Inference API** — run models without GPUs\n\nUse it for: sentiment analysis, text generation, image classification, translation, and much more!\n\nhuggingface.co',
  'langchain': '**LangChain** is a framework for building LLM apps:\n\n• 🔗 **Chains** — sequence of LLM calls\n• 🤖 **Agents** — LLMs that choose tools\n• 💾 **Memory** — conversation history\n• 📄 **RAG** — query your own documents\n\nPerfect for building: chatbots with memory, document Q&A, AI agents, and complex workflows.',
  'stable diffusion': '**Stable Diffusion** is an open-source image generation model:\n\n• 🆓 Free and open-source\n• 💻 Runs locally on your GPU\n• 🎨 Highly customizable with LoRA/ControlNet\n• 🖼️ Text-to-image, image-to-image, inpainting\n\nPowered by: latent diffusion + CLIP text encoder + U-Net denoising\n\nTools: ComfyUI, Automatic1111, SDXL',
  'midjourney': '**Midjourney** is an AI art generation tool:\n\n• 🎨 Known for **stunning artistic quality**\n• 💬 Works via Discord bot\n• 📸 Photorealistic and artistic styles\n• V6 is the latest version\n\nBest for: concept art, illustrations, creative projects\nAccess: midjourney.com (via Discord)',
  'copilot': '**GitHub Copilot** is an AI coding assistant:\n\n• ⌨️ Suggests code as you type in VS Code\n• 🧩 Powered by OpenAI Codex\n• 📝 Generates functions from comments\n• 🧪 Creates unit tests automatically\n• 💡 Explains code in natural language\n\nAlternatives: **Cursor** (AI-native editor), **Claude Code** (terminal agent)',
  'prompt engineering': '**Prompt Engineering** — getting the best from AI:\n\n• **Zero-shot:** Ask directly without examples\n• **Few-shot:** Give examples first\n• **Chain-of-thought:** "Think step by step"\n• **System prompts:** Set role and behavior\n\nTips:\n• Be specific and clear\n• Provide context and constraints\n• Use structured formats (JSON, XML)\n• Iterate and refine',
  'rag': '**RAG** (Retrieval-Augmented Generation):\n\n1. Load your documents\n2. Split into chunks\n3. Create embeddings (vectors)\n4. Store in vector database\n5. User asks a question\n6. Find relevant chunks\n7. Send chunks + question to LLM\n8. Get a grounded, accurate answer\n\nTools: LangChain, LlamaIndex, Supabase pgvector',
  'default': 'That\'s a great question! I can help with a wide range of AI topics:\n\n• 🧠 Machine Learning & Deep Learning\n• 💬 NLP & Large Language Models\n• 👁️ Computer Vision\n• 🤖 AI Tools — Claude, ChatGPT, Gemini\n• ⚡ Supabase, Hugging Face, LangChain\n• 🎨 Generative AI — DALL-E, Midjourney, Stable Diffusion\n• 💻 AI Coding — Copilot, Cursor\n• ⚖️ AI Ethics & Safety\n• 🚀 Prompt Engineering & RAG\n\nAsk about any tool or topic above, or explore our learning paths!'
};

// ── STATE ──
let currentView = 'home';
let currentTopic = null;
let currentLessonIndex = 0;
let chatOpen = false;

// ── THEME ──
function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  document.querySelector('.toggle-thumb').textContent = next === 'dark' ? '🌙' : '☀️';
  localStorage.setItem('na-theme', next);
}

function loadTheme() {
  const saved = localStorage.getItem('na-theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
    document.querySelector('.toggle-thumb').textContent = saved === 'dark' ? '🌙' : '☀️';
  }
}

// ── NAVIGATION ──
function showHome() {
  switchView('home');
  setActiveNav('nav-home');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showSection(section) {
  if (section === 'paths') {
    switchView('home');
    setActiveNav('nav-paths');
    setTimeout(() => {
      document.getElementById('paths-section').scrollIntoView({ behavior: 'smooth' });
    }, 100);
  } else if (section === 'glossary') {
    switchView('glossary');
    setActiveNav('nav-glossary');
    window.scrollTo({ top: 0 });
  } else if (section === 'resources') {
    switchView('resources');
    setActiveNav('nav-resources');
    window.scrollTo({ top: 0 });
  }
}

function switchView(view) {
  const views = ['home-view', 'topic-view', 'lesson-view', 'glossary-view', 'resources-view'];
  const targetView = document.getElementById(view + '-view');
  
  if (currentView === view && targetView && !targetView.classList.contains('view-hidden')) return;

  // Fade out current
  views.forEach(v => {
    const el = document.getElementById(v);
    if (!el.classList.contains('view-hidden')) {
      el.classList.add('view-exit');
      setTimeout(() => {
        el.classList.add('view-hidden');
        el.classList.remove('view-exit');
      }, 300);
    }
  });

  // Fade in new
  setTimeout(() => {
    targetView.classList.remove('view-hidden');
    targetView.classList.add('view-enter');
    setTimeout(() => targetView.classList.remove('view-enter'), 400);
    currentView = view;
  }, 300);
}

function setActiveNav(id) {
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

function toggleMobileMenu() {
  document.getElementById('nav-links').classList.toggle('open');
}

// ── RENDER PATHS ──
function renderPaths(filter = 'all') {
  const grid = document.getElementById('paths-grid');
  const filtered = filter === 'all' ? learningPaths : learningPaths.filter(p => p.difficulty === filter);
  grid.innerHTML = filtered.map(p => `
    <div class="path-card reveal visible" onclick="openTopic('${p.id}')">
      <div class="path-card-image-wrapper">
        <img src="${p.image}" alt="${p.title}" class="path-card-image">
        <span class="difficulty">${p.difficulty}</span>
      </div>
      <div class="path-card-body">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="path-card-meta">
          <span>📚 ${p.lessons} lessons</span>
          <span>⏱️ ${p.duration}</span>
        </div>
        <div class="path-progress"><div class="path-progress-fill" style="width: ${p.progress}%"></div></div>
      </div>
    </div>
  `).join('');
}

function filterPaths(filter) {
  document.querySelectorAll('#path-tabs .tab-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  renderPaths(filter);
}

// ── TOPIC DETAIL ──
function openTopic(id) {
  const path = learningPaths.find(p => p.id === id);
  if (!path) return;
  currentTopic = path;
  document.getElementById('topic-title').textContent = path.title;
  document.getElementById('topic-description').textContent = path.fullDescription;

  const list = document.getElementById('lessons-list');
  list.innerHTML = path.content.map((lesson, i) => `
    <div class="lesson-card" onclick="openLesson(${i})">
      <div class="lesson-header">
        <div class="lesson-number">${i + 1}</div>
        <h3>${lesson.title}</h3>
      </div>
      <p class="lesson-desc">${lesson.desc}</p>
      <div class="lesson-meta">
        <span>⏱️ ${lesson.time}</span>
      </div>
    </div>
  `).join('');

  switchView('topic');
  setActiveNav('nav-paths');
  window.scrollTo({ top: 0 });
}

// ── LESSON VIEW ──
function openLesson(index) {
  if (!currentTopic || !currentTopic.content[index]) return;
  currentLessonIndex = index;
  const lesson = currentTopic.content[index];

  document.getElementById('lesson-title').textContent = lesson.title;
  document.getElementById('lesson-body').innerHTML = lesson.body;

  // Quiz
  const quizContainer = document.getElementById('lesson-quiz');
  if (lesson.quiz) {
    quizContainer.style.display = 'block';
    document.getElementById('quiz-question').textContent = '🧪 Quiz: ' + lesson.quiz.q;
    document.getElementById('quiz-options').innerHTML = lesson.quiz.options.map((opt, i) => `
      <button class="quiz-option" onclick="checkAnswer(this, ${i}, ${lesson.quiz.answer})">${opt}</button>
    `).join('');
  } else {
    quizContainer.style.display = 'none';
  }

  // Nav buttons
  document.getElementById('prev-lesson-btn').style.visibility = index > 0 ? 'visible' : 'hidden';
  document.getElementById('next-lesson-btn').style.visibility = index < currentTopic.content.length - 1 ? 'visible' : 'hidden';

  switchView('lesson');
  window.scrollTo({ top: 0 });
}

function navigateLesson(dir) {
  openLesson(currentLessonIndex + dir);
}

function backFromLesson() {
  if (currentTopic) openTopic(currentTopic.id);
}

function checkAnswer(btn, selected, correct) {
  const options = document.querySelectorAll('.quiz-option');
  options.forEach((o, i) => {
    o.disabled = true;
    if (i === correct) o.classList.add('correct');
    else if (i === selected && i !== correct) o.classList.add('wrong');
  });
  const score = selected === correct ? 100 : 0;
  if (selected === correct) showToast('✅ Correct! Well done!');
  else showToast('❌ Not quite — see the correct answer highlighted.');
  // Save progress to Supabase
  if (currentTopic && typeof markLessonComplete === 'function') {
    markLessonComplete(currentTopic.id, currentLessonIndex, score);
  }
}

// ── GLOSSARY ──
function renderGlossary(filter = '') {
  const grid = document.getElementById('glossary-grid');
  const filtered = filter ? glossaryTerms.filter(t =>
    t.term.toLowerCase().includes(filter.toLowerCase()) ||
    t.definition.toLowerCase().includes(filter.toLowerCase())
  ) : glossaryTerms;

  grid.innerHTML = filtered.map(t => `
    <div class="glossary-item">
      <h3>${t.term}</h3>
      <p>${t.definition}</p>
    </div>
  `).join('');
}

function filterGlossary(val) { renderGlossary(val); }

// ── RESOURCES ──
function renderResources(filter = 'all') {
  const grid = document.getElementById('resources-grid');
  const filtered = filter === 'all' ? resources : resources.filter(r => r.type === filter);
  grid.innerHTML = filtered.map(r => `
    <div class="path-card reveal visible">
      <div class="path-card-body" style="padding-top: var(--space-xl);">
        <div style="font-size: 2rem; margin-bottom: var(--space-sm);">${r.icon}</div>
        <h3>${r.title}</h3>
        <p>${r.desc}</p>
        <div class="path-card-meta" style="margin-top: var(--space-md);">
          <span style="text-transform: capitalize;">📂 ${r.type}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function filterResources(filter) {
  document.querySelectorAll('#resource-tabs .tab-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  renderResources(filter);
}

// ── SEARCH ──
function handleSearch(query) {
  if (!query.trim()) return;
  const q = query.toLowerCase();
  // Search through learning paths and glossary
  const matchingPaths = learningPaths.filter(p =>
    p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
  );
  if (matchingPaths.length > 0) {
    showSection('paths');
    renderPaths('all');
  }
}

// CHATBOT (AI-Powered via Supabase Edge Function)
// API key is securely stored on the server — NOT in the browser
// Function URL will be constructed at call time to ensure SUPABASE_URL is defined

// Conversation history for context
let chatHistory = [];

function toggleChat() {
  chatOpen = !chatOpen;
  document.getElementById('chat-window').classList.toggle('open', chatOpen);
  document.getElementById('chat-fab').classList.toggle('active', chatOpen);
  document.getElementById('chat-fab').textContent = chatOpen ? '✕' : '🤖';
  if (chatOpen) document.getElementById('chat-input').focus();
}

function openChat() {
  if (!chatOpen) toggleChat();
}

async function sendMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, 'user');
  input.value = '';
  input.disabled = true;

  // Save to Supabase if logged in
  if (typeof saveChatMessage === 'function') saveChatMessage(text, 'user');

  // Hide suggestions after first message
  document.getElementById('chat-suggestions').style.display = 'none';

  // Add to conversation history
  chatHistory.push({ role: 'user', content: text });

  // Keep only last 10 messages for context window
  if (chatHistory.length > 20) chatHistory = chatHistory.slice(-20);

  // Show typing indicator
  showTyping();

  try {
    const response = await getAIResponse();
    removeTyping();
    await addMessage(response, 'bot');
    chatHistory.push({ role: 'assistant', content: response });

    // Save bot response to Supabase
    if (typeof saveChatMessage === 'function') saveChatMessage(response, 'bot');
  } catch (err) {
    removeTyping();
    console.error('AI response error:', err);
    // Fallback to keyword-based response
    const fallback = getKeywordResponse(text);
    await addMessage(fallback, 'bot');
    chatHistory.push({ role: 'assistant', content: fallback });
  }

  input.disabled = false;
  input.focus();
}

function sendSuggestion(text) {
  document.getElementById('chat-input').value = text;
  sendMessage();
}

async function getAIResponse() {
  const OPENROUTER_KEY = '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';
  const SYSTEM_PROMPT = `You are "Neural", the AI tutor for NeuralAcademy... Friendly, knowledgeable, and uses emojis/formatting...`;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.origin,
        'X-Title': 'NeuralAcademy local'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o-mini',
        messages: [
          { role: 'system', content: `You are "Neural", the AI tutor for NeuralAcademy — an interactive platform for learning Artificial Intelligence, Machine Learning, Deep Learning, NLP, Computer Vision, and more.

Your personality:
- Friendly, encouraging, and knowledgeable — like a brilliant study buddy
- Use clear explanations with real-world examples
- Format responses with **bold** for key terms and bullet points (•) for lists
- Use emojis sparingly but effectively (🧠 💡 🚀 ✅)
- Keep answers concise but thorough (aim for 100-250 words unless a deep dive is requested)` },
          ...chatHistory.slice(-20)
        ]
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error?.message || `AI error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || "I'm sorry, I couldn't generate a response.";
  } catch (err) {
    console.error('Direct AI call failed:', err);
    throw err; // Let it fall back to standard keyword response
  }
}

// Fallback keyword-based responses (used when API fails)
function getKeywordResponse(input) {
  const q = input.toLowerCase();
  for (const [key, response] of Object.entries(chatResponses)) {
    if (key === 'default') continue;
    const keywords = key.split(' ');
    if (keywords.every(k => q.includes(k)) || q.includes(key)) {
      return response;
    }
  }
  if (q.includes('hello') || q.includes('hi') || q.includes('hey'))
    return 'Hello! 👋 Welcome to NeuralAcademy. I\'m here to help you learn AI. What topic would you like to explore?';
  if (q.includes('thank'))
    return 'You\'re welcome! Happy to help. Feel free to ask more questions anytime. 😊';
  return chatResponses['default'];
}

async function addMessage(text, sender) {
  const container = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = `chat-message ${sender}`;
  const now = new Date();
  const time = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
  
  if (sender === 'user') {
    div.innerHTML = `${formatMessage(text)}<div class="msg-time">${time}</div>`;
    container.appendChild(div);
  } else {
    // Bot message with typewriter effect
    div.innerHTML = `<div class="typing-content"></div><div class="msg-time">${time}</div>`;
    container.appendChild(div);
    const contentDiv = div.querySelector('.typing-content');
    
    // Simulate streaming/typing
    const words = text.split(' ');
    let currentText = '';
    for (let i = 0; i < words.length; i++) {
        currentText += words[i] + ' ';
        contentDiv.innerHTML = formatMessage(currentText);
        container.scrollTop = container.scrollHeight;
        await new Promise(resolve => setTimeout(resolve, 20 + Math.random() * 30));
    }
  }
  
  container.scrollTop = container.scrollHeight;
}

function formatMessage(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>')
    .replace(/• /g, '&bull; ');
}

function showTyping() {
  const container = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = 'chat-typing';
  div.id = 'typing-indicator';
  div.innerHTML = '<div class="dot"></div><div class="dot"></div><div class="dot"></div>';
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function removeTyping() {
  const t = document.getElementById('typing-indicator');
  if (t) t.remove();
}


// ── TOAST ──
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── SCROLL EFFECTS ──
function handleScroll() {
  // Nav shrink
  const nav = document.getElementById('main-nav');
  nav.classList.toggle('scrolled', window.scrollY > 50);

  // Scroll progress bar
  const scrollProgress = document.getElementById('scroll-progress');
  if (scrollProgress) {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = scrollPercent + '%';
  }

  // Reveal on scroll
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
}

// ── COUNTER ANIMATION ──
function animateCounters() {
  document.querySelectorAll('[data-target]').forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current) + '+';
    }, 16);
  });
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  renderPaths();
  renderGlossary();
  renderResources();
  window.addEventListener('scroll', handleScroll);

  // Animate counters when stats section is visible
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.disconnect();
      }
    });
  });
  observer.observe(document.getElementById('stats-bar'));

  // Initial reveal
  setTimeout(() => handleScroll(), 100);

  // ── Hero Typing Effect ──
  initTypingEffect();

  // ── 3D Tilt Effect on Cards ──
  init3DTilt();

  // ── Remove Boot Loader ──
  setTimeout(() => {
    const loader = document.getElementById('boot-loader');
    if (loader) {
      loader.classList.add('fade-out');
      setTimeout(() => loader.remove(), 800);
    }
  }, 1500);
});

// ── TYPING EFFECT ──
function initTypingEffect() {
  const heroP = document.querySelector('.hero p');
  if (!heroP) return;
  const originalText = heroP.textContent;
  heroP.textContent = '';
  heroP.style.opacity = '1';

  let charIndex = 0;
  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';
  heroP.appendChild(cursor);

  function typeChar() {
    if (charIndex < originalText.length) {
      heroP.insertBefore(
        document.createTextNode(originalText[charIndex]),
        cursor
      );
      charIndex++;
      setTimeout(typeChar, 12 + Math.random() * 18);
    } else {
      setTimeout(() => cursor.style.display = 'none', 2500);
    }
  }

  // Start typing after hero fade-in
  setTimeout(typeChar, 1200);
}

// ── 3D TILT EFFECT ──
function init3DTilt() {
  const tiltSelector = '.path-card, .feature-card, .stat-card';

  document.addEventListener('mousemove', (e) => {
    document.querySelectorAll(tiltSelector).forEach(card => {
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;
      const maxDist = 400;

      if (Math.abs(distX) < maxDist && Math.abs(distY) < maxDist) {
        const rotateY = (distX / maxDist) * 4;
        const rotateX = -(distY / maxDist) * 4;
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      }
    });
  });

  // Hero Image Parallax
  const heroImage = document.querySelector('.hero-image');
  if (heroImage) {
    document.addEventListener('mousemove', (e) => {
      const moveX = (e.clientX - window.innerWidth / 2) / 40;
      const moveY = (e.clientY - window.innerHeight / 2) / 40;
      heroImage.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px)) rotate(${moveX/2}deg)`;
    });
  }
}

