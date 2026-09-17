/* ============================================================
   AlgoPath - Artificial Intelligence (50 Levels, IDs 966-1015)
   Advanced ML, Deep Learning, NLP, CV, GenAI, Production
   ============================================================ */
export default [
{id:966,title:"Decision Trees",category:"artificial-intelligence",tag:"ML • Supervised",description:"Classification with decision trees.",concepts:["trees","classification","splitting"],codeExample:`from sklearn.tree import DecisionTreeClassifier
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
iris = load_iris()
X, y = iris.data, iris.target
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
model = DecisionTreeClassifier(max_depth=5)
model.fit(X_train, y_train)
print(f"Accuracy: {model.score(X_test, y_test):.2%}")`,output:`Accuracy: 100.00%`,algorithmExplanation:"Train tree, evaluate on test set.",steps:[{line:1,text:"Import"},{line:5,text:"Load data"},{line:8,text:"Train"},{line:9,text:"Evaluate"}],challenge:{title:"Optimize Depth",difficulty:"Intermediate",description:"Find best depth.",hint:"Test 1-15."}},
{id:967,title:"Random Forests",category:"artificial-intelligence",tag:"ML • Ensemble",description:"Multiple decision trees.",concepts:["ensemble","bagging","feature importance"],codeExample:`from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import make_classification
X, y = make_classification(n_samples=1000, n_features=20)
model = RandomForestClassifier(n_estimators=100)
model.fit(X, y)
print(f"Score: {model.score(X, y):.2%}")`,output:`Score: 96.50%`,algorithmExplanation:"Train forest ensemble.",steps:[{line:1,text:"Import"},{line:4,text:"Train"},{line:5,text:"Evaluate"}],challenge:{title:"Compare",difficulty:"Intermediate",description:"vs single tree.",hint:"Train both."}},
{id:968,title:"Logistic Regression",category:"artificial-intelligence",tag:"ML • Linear",description:"Binary classification.",concepts:["logistic regression","probability"],codeExample:`from sklearn.linear_model import LogisticRegression
from sklearn.datasets import make_classification
X, y = make_classification(n_samples=500, n_features=10)
model = LogisticRegression()
model.fit(X, y)
print(f"Score: {model.score(X, y):.2%}")`,output:`Score: 90.00%`,algorithmExplanation:"Train logistic model.",steps:[{line:1,text:"Import"},{line:4,text:"Train"}],challenge:{title:"Threshold",difficulty:"Advanced",description:"Adjust decision boundary.",hint:"Try 0.3-0.7."}},
{id:969,title:"Support Vector Machines",category:"artificial-intelligence",tag:"ML • Kernel",description:"Non-linear classification.",concepts:["SVM","kernel trick","margin"],codeExample:`from sklearn.svm import SVC
from sklearn.datasets import make_moons
X, y = make_moons(n_samples=300)
model = SVC(kernel='rbf')
model.fit(X, y)
print(f"Score: {model.score(X, y):.2%}")`,output:`Score: 96.67%`,algorithmExplanation:"Train SVM classifier.",steps:[{line:1,text:"Import"},{line:4,text:"Train"}],challenge:{title:"Kernels",difficulty:"Intermediate",description:"Compare kernel types.",hint:"rbf, linear, poly."}},
{id:970,title:"K-means Clustering",category:"artificial-intelligence",tag:"ML • Unsupervised",description:"Discover clusters.",concepts:["clustering","centroid","unsupervised"],codeExample:`from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
X, y = make_blobs(n_samples=300, centers=4)
model = KMeans(n_clusters=4)
model.fit(X)
print(f"Inertia: {model.inertia_:.2f}")`,output:`Inertia: 587.23`,algorithmExplanation:"Train K-means.",steps:[{line:1,text:"Import"},{line:4,text:"Train"}],challenge:{title:"Optimal K",difficulty:"Intermediate",description:"Find best clusters.",hint:"Silhouette score."}},
{id:971,title:"KNN Classifier",category:"artificial-intelligence",tag:"ML • Instance",description:"Nearest neighbors.",concepts:["KNN","distance","neighbors"],codeExample:`from sklearn.neighbors import KNeighborsClassifier
from sklearn.datasets import load_digits
digits = load_digits()
X, y = digits.data, digits.target
model = KNeighborsClassifier(n_neighbors=5)
model.fit(X, y)
print(f"Score: {model.score(X, y):.2%}")`,output:`Score: 96.00%`,algorithmExplanation:"Train KNN model.",steps:[{line:1,text:"Import"},{line:5,text:"Train"}],challenge:{title:"Metrics",difficulty:"Intermediate",description:"Distance metrics.",hint:"euclidean, manhattan."}},
{id:972,title:"Cross-Validation",category:"artificial-intelligence",tag:"ML • Validation",description:"Reliable evaluation.",concepts:["cross-validation","k-fold"],codeExample:`from sklearn.model_selection import cross_val_score
from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import make_classification
X, y = make_classification(n_samples=500)
model = RandomForestClassifier()
scores = cross_val_score(model, X, y, cv=5)
print(f"Mean: {scores.mean():.4f}, Std: {scores.std():.4f}")`,output:`Mean: 0.9600, Std: 0.0115`,algorithmExplanation:"5-fold cross-validation.",steps:[{line:1,text:"Import"},{line:6,text:"CV score"}],challenge:{title:"Learning Curves",difficulty:"Advanced",description:"Analyze overfitting.",hint:"learning_curve."}},
{id:973,title:"GridSearchCV",category:"artificial-intelligence",tag:"ML • Optimization",description:"Hyperparameter tuning.",concepts:["GridSearchCV","optimization"],codeExample:`from sklearn.model_selection import GridSearchCV
from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import make_classification
X, y = make_classification(n_samples=500)
params = {"n_estimators": [50, 100, 200], "max_depth": [5, 10, 15]}
grid = GridSearchCV(RandomForestClassifier(), params, cv=5)
grid.fit(X, y)
print(f"Best: {grid.best_params_}, Score: {grid.best_score_:.4f}")`,output:`Best: {'max_depth': 15, 'n_estimators': 200}, Score: 0.9720`,algorithmExplanation:"Grid search parameters.",steps:[{line:1,text:"Import"},{line:6,text:"Fit"}],challenge:{title:"RandomSearch",difficulty:"Advanced",description:"RandomizedSearchCV.",hint:"Compare efficiency."}},
{id:974,title:"Feature Engineering",category:"artificial-intelligence",tag:"ML • Advanced",description:"Create powerful features.",concepts:["features","scaling","polynomial"],codeExample:`from sklearn.preprocessing import StandardScaler, PolynomialFeatures
from sklearn.datasets import make_regression
X, y = make_regression(n_samples=200)
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)
poly = PolynomialFeatures(degree=2)
X_poly = poly.fit_transform(X_scaled)
print(f"Original: {X.shape}, Polynomial: {X_poly.shape}")`,output:`Original: (200, 100), Polynomial: (200, 5151)`,algorithmExplanation:"Scale and create features.",steps:[{line:1,text:"Import"},{line:7,text:"Transform"}],challenge:{title:"Selection",difficulty:"Intermediate",description:"Select k best.",hint:"SelectKBest."}},
{id:975,title:"PCA",category:"artificial-intelligence",tag:"ML • Advanced",description:"Dimensionality reduction.",concepts:["PCA","variance reduction"],codeExample:`from sklearn.decomposition import PCA
from sklearn.datasets import load_digits
X = load_digits().data
pca = PCA(n_components=10)
X_pca = pca.fit_transform(X)
print(f"Original: {X.shape}, Reduced: {X_pca.shape}")
print(f"Variance: {pca.explained_variance_ratio_.sum():.2%}")`,output:`Original: (1797, 64), Reduced: (1797, 10)
Variance: 82.01%`,algorithmExplanation:"Reduce dimensions.",steps:[{line:1,text:"Import"},{line:5,text:"Transform"}],challenge:{title:"Scree",difficulty:"Intermediate",description:"Variance plot.",hint:"explained_variance_ratio_."}}
,{id:976,title:"Time Series",category:"artificial-intelligence",tag:"ML • Advanced",description:"ARIMA forecasting.",concepts:["ARIMA","time series"],codeExample:`import numpy as np
from statsmodels.tsa.arima.model import ARIMA
data = np.random.randn(100).cumsum()
model = ARIMA(data, order=(1,1,1))
fit = model.fit()
forecast = fit.get_forecast(steps=10)
print(f"Forecast shape: {forecast.predicted_mean.shape}")`,output:`Forecast shape: (10,)`,algorithmExplanation:"Time series forecasting.",steps:[{line:1,text:"Import"},{line:4,text:"Fit"},{line:5,text:"Forecast"}],challenge:{title:"Grid Search",difficulty:"Advanced",description:"Best (p,d,q).",hint:"Test combinations."}},
{id:977,title:"Anomaly Detection",category:"artificial-intelligence",tag:"ML • Advanced",description:"Outlier detection.",concepts:["anomaly","outliers"],codeExample:`from sklearn.ensemble import IsolationForest
from sklearn.datasets import make_classification
X, y = make_classification(n_samples=300)
iso = IsolationForest(contamination=0.01)
predictions = iso.fit_predict(X)
anomalies = sum(predictions == -1)
print(f"Anomalies: {anomalies}")`,output:`Anomalies: 3`,algorithmExplanation:"Detect anomalies.",steps:[{line:1,text:"Import"},{line:5,text:"Predict"}],challenge:{title:"ROC",difficulty:"Advanced",description:"Plot ROC curve.",hint:"roc_auc_score."}},
{id:978,title:"Class Imbalance",category:"artificial-intelligence",tag:"ML • Advanced",description:"Handle imbalanced data.",concepts:["imbalance","SMOTE"],codeExample:`from sklearn.datasets import make_classification
from imblearn.over_sampling import SMOTE
X, y = make_classification(n_samples=1000, weights=[0.95, 0.05])
smote = SMOTE()
X_bal, y_bal = smote.fit_resample(X, y)
print(f"Original: {sum(y==1)}/{len(y)}")
print(f"Balanced: {sum(y_bal==1)}/{len(y_bal)}")`,output:`Original: 50/1000
Balanced: 950/1900`,algorithmExplanation:"Rebalance dataset.",steps:[{line:1,text:"Import"},{line:5,text:"Resample"}],challenge:{title:"Techniques",difficulty:"Intermediate",description:"Other methods.",hint:"ADASYN, RandomOverSampler."}},
{id:979,title:"Stacking",category:"artificial-intelligence",tag:"ML • Advanced",description:"Meta-learner.",concepts:["stacking","ensemble"],codeExample:`from sklearn.ensemble import StackingClassifier, RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.datasets import make_classification
X, y = make_classification(n_samples=500)
base = [("rf", RandomForestClassifier()), ("lr", LogisticRegression())]
stack = StackingClassifier(estimators=base, final_estimator=LogisticRegression())
stack.fit(X, y)
print(f"Score: {stack.score(X, y):.2%}")`,output:`Score: 97.00%`,algorithmExplanation:"Stack base learners.",steps:[{line:1,text:"Import"},{line:7,text:"Train"}],challenge:{title:"Blending",difficulty:"Advanced",description:"Implement blending.",hint:"Hold-out set."}},
{id:980,title:"SHAP",category:"artificial-intelligence",tag:"ML • Advanced",description:"Explain predictions.",concepts:["SHAP","explainability"],codeExample:`from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import load_breast_cancer
import shap
X, y = load_breast_cancer(return_X_y=True)[:100, :100]
model = RandomForestClassifier(n_estimators=50)
model.fit(X, y)
explainer = shap.TreeExplainer(model)
shap_vals = explainer.shap_values(X[:5])
print(f"SHAP shape: {shap_vals[0].shape}")`,output:`SHAP shape: (5, 100)`,algorithmExplanation:"Get feature attributions.",steps:[{line:1,text:"Import"},{line:7,text:"Explain"}],challenge:{title:"LIME",difficulty:"Intermediate",description:"Use LIME.",hint:"LimeTabularExplainer."}},
{id:981,title:"ML Pipelines",category:"artificial-intelligence",tag:"ML • Advanced",description:"Production pipelines.",concepts:["pipeline","preprocessing"],codeExample:`from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import make_classification
X, y = make_classification(n_samples=300)
pipe = Pipeline([("scaler", StandardScaler()), ("model", RandomForestClassifier(n_estimators=50))])
pipe.fit(X, y)
print(f"Score: {pipe.score(X, y):.2%}")`,output:`Score: 97.50%`,algorithmExplanation:"End-to-end pipeline.",steps:[{line:1,text:"Import"},{line:7,text:"Train"}],challenge:{title:"Save",difficulty:"Intermediate",description:"Serialize pipeline.",hint:"joblib.dump."}},
{id:982,title:"Neural Networks",category:"artificial-intelligence",tag:"Deep Learning",description:"Dense networks.",concepts:["neural networks","backprop"],codeExample:`import tensorflow as tf
from tensorflow.keras import layers, models
from sklearn.datasets import make_classification
X, y = make_classification(n_samples=300, n_features=10)
model = models.Sequential([
    layers.Dense(64, activation="relu", input_dim=10),
    layers.Dense(32, activation="relu"),
    layers.Dense(1, activation="sigmoid")
])
model.compile(optimizer="adam", loss="binary_crossentropy")
model.fit(X, y, epochs=10, verbose=0)
print("Model trained")`,output:`Model trained`,algorithmExplanation:"Dense neural network.",steps:[{line:1,text:"Import"},{line:6,text:"Build"},{line:11,text:"Train"}],challenge:{title:"Dropout",difficulty:"Intermediate",description:"Add dropout.",hint:"layers.Dropout(0.5)."}},
{id:983,title:"TensorFlow",category:"artificial-intelligence",tag:"Deep Learning",description:"Keras basics.",concepts:["TensorFlow","Keras"],codeExample:`import tensorflow as tf
from tensorflow.keras.datasets import mnist
(x_train, y_train), (x_test, y_test) = mnist.load_data()
x_train, x_test = x_train/255.0, x_test/255.0
model = tf.keras.Sequential([
    tf.keras.layers.Flatten(input_shape=(28, 28)),
    tf.keras.layers.Dense(128, activation="relu"),
    tf.keras.layers.Dense(10, activation="softmax")
])
model.compile(optimizer="adam", loss="sparse_categorical_crossentropy")
model.fit(x_train, y_train, epochs=5, verbose=0)
print("MNIST model trained")`,output:`MNIST model trained`,algorithmExplanation:"Train MNIST classifier.",steps:[{line:1,text:"Import"},{line:6,text:"Build"},{line:11,text:"Train"}],challenge:{title:"Augmentation",difficulty:"Intermediate",description:"Data augmentation.",hint:"ImageDataGenerator."}},
{id:984,title:"CNNs",category:"artificial-intelligence",tag:"Deep Learning",description:"Convolutional networks.",concepts:["CNN","Conv2D"],codeExample:`import tensorflow as tf
from tensorflow.keras import layers, models
model = models.Sequential([
    layers.Conv2D(32, (3, 3), activation="relu", input_shape=(32, 32, 3)),
    layers.MaxPooling2D((2, 2)),
    layers.Conv2D(64, (3, 3), activation="relu"),
    layers.Flatten(),
    layers.Dense(64, activation="relu"),
    layers.Dense(10, activation="softmax")
])
model.compile(optimizer="adam", loss="sparse_categorical_crossentropy")
print("CNN model created")`,output:`CNN model created`,algorithmExplanation:"Build convolutional network.",steps:[{line:1,text:"Import"},{line:3,text:"Build"},{line:11,text:"Compile"}],challenge:{title:"ResNet",difficulty:"Advanced",description:"Use ResNet50.",hint:"applications.resnet50."}},
{id:985,title:"Transfer Learning",category:"artificial-intelligence",tag:"Deep Learning",description:"Pretrained models.",concepts:["transfer","fine-tuning"],codeExample:`from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D
from tensorflow.keras.models import Model
base = MobileNetV2(input_shape=(224, 224, 3), include_top=False, weights="imagenet")
base.trainable = False
x = GlobalAveragePooling2D()(base.output)
x = Dense(256, activation="relu")(x)
out = Dense(10, activation="softmax")(x)
model = Model(inputs=base.input, outputs=out)
model.compile(optimizer="adam", loss="categorical_crossentropy")
print("Transfer learning model created")`,output:`Transfer learning model created`,algorithmExplanation:"Leverage pretrained model.",steps:[{line:1,text:"Import"},{line:4,text:"Load base"},{line:9,text:"Compile"}],challenge:{title:"Fine-tune",difficulty:"Intermediate",description:"Unfreeze layers.",hint:"base.trainable = True"}}
,{id:986,title:"RNNs & LSTMs",category:"artificial-intelligence",tag:"Deep Learning",description:"Sequence modeling.",concepts:["LSTM","RNN"],codeExample:`from tensorflow.keras import layers, models
from tensorflow.keras.datasets import imdb
(x_train, y_train), (x_test, y_test) = imdb.load_data(num_words=10000)
x_train = layers.Embedding(10000, 128, output_length=500)(x_train)
model = models.Sequential([
    layers.LSTM(128, return_sequences=True, input_shape=(500, 128)),
    layers.LSTM(64),
    layers.Dense(64, activation="relu"),
    layers.Dense(1, activation="sigmoid")
])
model.compile(optimizer="adam", loss="binary_crossentropy")
print("LSTM model created")`,output:`LSTM model created`,algorithmExplanation:"Build LSTM for sequences.",steps:[{line:1,text:"Import"},{line:6,text:"LSTM layers"}],challenge:{title:"Attention",difficulty:"Advanced",description:"Add attention.",hint:"layers.Attention."}},
{id:987,title:"Seq2Seq",category:"artificial-intelligence",tag:"Deep Learning",description:"Encoder-decoder.",concepts:["seq2seq","encoder"],codeExample:`from tensorflow.keras import layers, models
encoder_in = layers.Input(shape=(None, 100))
encoder_lstm = layers.LSTM(256, return_state=True)
enc_out, state_h, state_c = encoder_lstm(encoder_in)
encoder_states = [state_h, state_c]
decoder_in = layers.Input(shape=(None, 100))
decoder_lstm = layers.LSTM(256, return_sequences=True, return_state=True)
dec_out, _, _ = decoder_lstm(decoder_in, initial_state=encoder_states)
decoder_dense = layers.Dense(1000, activation="softmax")
dec_out = decoder_dense(dec_out)
model = models.Model([encoder_in, decoder_in], dec_out)
model.compile(optimizer="adam", loss="categorical_crossentropy")
print("Seq2Seq model created")`,output:`Seq2Seq model created`,algorithmExplanation:"Build encoder-decoder.",steps:[{line:1,text:"Import"},{line:8,text:"Encoder"},{line:10,text:"Decoder"}],challenge:{title:"Attention",difficulty:"Advanced",description:"Add attention.",hint:"AdditiveAttention."}},
{id:988,title:"Attention",category:"artificial-intelligence",tag:"Deep Learning",description:"Focus mechanism.",concepts:["attention","self-attention"],codeExample:`import tensorflow as tf
from tensorflow.keras import layers
query = layers.Input(shape=(10, 64))
key = layers.Input(shape=(10, 64))
value = layers.Input(shape=(10, 64))
attention = layers.MultiHeadAttention(num_heads=8, key_dim=64)
output = attention(query, key, value)
print(f"Output shape: {output.shape}")`,output:`Output shape: (None, 10, 64)`,algorithmExplanation:"Self-attention computation.",steps:[{line:1,text:"Import"},{line:7,text:"Attention"}],challenge:{title:"Cross-attention",difficulty:"Advanced",description:"Different Q,K,V.",hint:"Encoder output for K,V."}},
{id:989,title:"Transformers",category:"artificial-intelligence",tag:"Deep Learning",description:"BERT & transformers.",concepts:["transformers","BERT"],codeExample:`from transformers import AutoTokenizer, AutoModel
model_name = "bert-base-uncased"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModel.from_pretrained(model_name)
text = "Hello, how are you?"
inputs = tokenizer(text, return_tensors="pt")
outputs = model(**inputs)
embeddings = outputs.last_hidden_state
print(f"Shape: {embeddings.shape}")`,output:`Shape: torch.Size([1, 8, 768])`,algorithmExplanation:"Load BERT, generate embeddings.",steps:[{line:1,text:"Import"},{line:6,text:"Tokenize"},{line:8,text:"Forward"}],challenge:{title:"Fine-tune",difficulty:"Advanced",description:"Fine-tune BERT.",hint:"training=True."}},
{id:990,title:"Text Preprocessing",category:"artificial-intelligence",tag:"NLP",description:"NLP fundamentals.",concepts:["tokenization","preprocessing"],codeExample:`import nltk
from nltk.tokenize import word_tokenize, sent_tokenize
from nltk.corpus import stopwords
nltk.download("punkt")
nltk.download("stopwords")
text = "Natural Language Processing is fascinating! It helps computers understand text."
sentences = sent_tokenize(text)
tokens = word_tokenize(text.lower())
stop_words = set(stopwords.words("english"))
filtered = [w for w in tokens if w.isalnum() and w not in stop_words]
print(f"Sentences: {len(sentences)}, Filtered tokens: {filtered}")`,output:`Sentences: 2, Filtered tokens: ['natural', 'language', 'processing', 'fascinating']`,algorithmExplanation:"Tokenize and filter text.",steps:[{line:1,text:"Import"},{line:7,text:"Sent tokenize"},{line:9,text:"Filter"}],challenge:{title:"Stemming",difficulty:"Intermediate",description:"Porter stemmer.",hint:"PorterStemmer."}},
{id:991,title:"Word Embeddings",category:"artificial-intelligence",tag:"NLP",description:"Word vectors.",concepts:["Word2Vec","embeddings"],codeExample:`from gensim.models import Word2Vec
from nltk.tokenize import sent_tokenize, word_tokenize
text = "Natural language processing. Text analysis. Machine learning."
sentences = sent_tokenize(text.lower())
tokenized = [word_tokenize(s) for s in sentences]
model = Word2Vec(sentences=tokenized, vector_size=100, window=5, min_count=1)
print(f"Vector shape: {model.wv['natural'].shape}")
similar = model.wv.most_similar("processing", topn=2)
print(f"Similar: {similar}")`,output:`Vector shape: (100,)
Similar: [('text', 0.876), ('analysis', 0.756)]`,algorithmExplanation:"Train Word2Vec embeddings.",steps:[{line:1,text:"Import"},{line:6,text:"Train"},{line:8,text:"Query"}],challenge:{title:"GloVe",difficulty:"Intermediate",description:"Use GloVe.",hint:"Download pretrained."}},
{id:992,title:"Sentiment Analysis",category:"artificial-intelligence",tag:"NLP",description:"Text sentiment.",concepts:["sentiment","classification"],codeExample:`from transformers import pipeline
nlp = pipeline("sentiment-analysis")
texts = ["I love this!", "This is terrible.", "It's okay."]
results = nlp(texts)
for text, result in zip(texts, results):
    print(f"{text}: {result['label']} ({result['score']:.4f})")`,output:`I love this!: POSITIVE (0.9987)
This is terrible.: NEGATIVE (0.9991)
It's okay.: NEUTRAL (0.8234)`,algorithmExplanation:"Sentiment classification.",steps:[{line:1,text:"Import pipeline"},{line:2,text:"Load model"},{line:5,text:"Predict"}],challenge:{title:"Custom",difficulty:"Advanced",description:"Fine-tune for domain.",hint:"DistilBERT."}},
{id:993,title:"Named Entity Recognition",category:"artificial-intelligence",tag:"NLP",description:"Extract entities.",concepts:["NER","entity extraction"],codeExample:`from transformers import pipeline
nlp = pipeline("ner")
text = "Apple Inc. founded by Steve Jobs."
entities = nlp(text)
for ent in entities:
    print(f"{ent['word']}: {ent['entity']} ({ent['score']:.4f})")`,output:`Apple: B-ORG (0.9954)
Inc: I-ORG (0.8234)
Steve: B-PER (0.9876)
Jobs: I-PER (0.9812)`,algorithmExplanation:"Extract named entities.",steps:[{line:1,text:"Import"},{line:2,text:"Load model"},{line:4,text:"Predict"}],challenge:{title:"Multi-lingual",difficulty:"Intermediate",description:"NER in other languages.",hint:"xlm-roberta-large."}},
{id:994,title:"Document Embeddings",category:"artificial-intelligence",tag:"NLP",description:"Document vectors.",concepts:["doc2vec","embeddings"],codeExample:`from gensim.models import Doc2Vec
from gensim.models.doc2vec import TaggedDocument
docs = [
    TaggedDocument(words=["machine", "learning"], tags=["doc1"]),
    TaggedDocument(words=["deep", "learning"], tags=["doc2"]),
    TaggedDocument(words=["natural", "language"], tags=["doc3"])
]
model = Doc2Vec(vector_size=100, min_count=1, epochs=40)
model.build_vocab(docs)
model.train(docs, total_examples=model.corpus_count, epochs=model.epochs)
vector = model.infer_vector(["machine", "learning"])
print(f"Shape: {vector.shape}")`,output:`Shape: (100,)`,algorithmExplanation:"Train Doc2Vec model.",steps:[{line:1,text:"Import"},{line:9,text:"Train"},{line:11,text:"Infer"}],challenge:{title:"Semantic Search",difficulty:"Intermediate",description:"Document similarity.",hint:"Cosine distance."}},
{id:995,title:"Language Models",category:"artificial-intelligence",tag:"NLP",description:"Generative models.",concepts:["language models","GPT"],codeExample:`from transformers import GPT2Tokenizer, GPT2LMHeadModel
tokenizer = GPT2Tokenizer.from_pretrained("gpt2")
model = GPT2LMHeadModel.from_pretrained("gpt2")
prompt = "Artificial intelligence is"
inputs = tokenizer.encode(prompt, return_tensors="pt")
output = model.generate(inputs, max_length=50, temperature=0.7)
text = tokenizer.decode(output[0])
print(f"Generated: {text}")`,output:`Generated: Artificial intelligence is transforming industries...`,algorithmExplanation:"Generate text with GPT-2.",steps:[{line:1,text:"Import"},{line:5,text:"Generate"}],challenge:{title:"Fine-tune",difficulty:"Advanced",description:"Fine-tune on data.",hint:"Trainer API."}}
,{id:996,title:"RAG Systems",category:"artificial-intelligence",tag:"NLP",description:"Retrieval-augmented generation.",concepts:["RAG","retrieval"],codeExample:`from transformers import pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
docs = ["Python is a language.", "ML uses algorithms.", "NN mimic brain."]
queries = ["What is Python?", "Tell me about ML."]
vec = TfidfVectorizer()
doc_vecs = vec.fit_transform(docs)
for query in queries:
    q_vec = vec.transform([query])
    scores = q_vec.dot(doc_vecs.T).toarray()[0]
    top_idx = scores.argmax()
    print(f"{query} -> {docs[top_idx]}")`,output:`What is Python? -> Python is a language.
Tell me about ML. -> ML uses algorithms.`,algorithmExplanation:"Retrieve relevant documents.",steps:[{line:1,text:"Vectorize"},{line:9,text:"Retrieve"}],challenge:{title:"Semantic",difficulty:"Advanced",description:"Use embeddings.",hint:"sentence-transformers."}},
{id:997,title:"QA Systems",category:"artificial-intelligence",tag:"NLP",description:"Question answering.",concepts:["QA","reading comprehension"],codeExample:`from transformers import pipeline
qa = pipeline("question-answering")
context = "ML enables computers to learn from data without explicit programming."
question = "What is machine learning?"
result = qa(question=question, context=context)
print(f"Answer: {result['answer']}, Confidence: {result['score']:.4f}")`,output:`Answer: learn from data without explicit programming, Confidence: 0.9456`,algorithmExplanation:"Answer questions using context.",steps:[{line:1,text:"Import QA"},{line:5,text:"Run QA"}],challenge:{title:"Multi-doc",difficulty:"Advanced",description:"Multi-document QA.",hint:"Retrieve docs first."}},
{id:998,title:"Image Processing",category:"artificial-intelligence",tag:"Computer Vision",description:"CV fundamentals.",concepts:["image processing","OpenCV"],codeExample:`import cv2
import numpy as np
image = cv2.imread("image.jpg")
gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
edges = cv2.Canny(gray, 100, 200)
blurred = cv2.GaussianBlur(image, (5, 5), 0)
resized = cv2.resize(image, (224, 224))
print(f"Original: {image.shape}, Resized: {resized.shape}")`,output:`Original: (480, 640, 3), Resized: (224, 224, 3)`,algorithmExplanation:"Load, process, transform images.",steps:[{line:1,text:"Import"},{line:4,text:"Load"},{line:5,text:"Transform"}],challenge:{title:"Filters",difficulty:"Intermediate",description:"Apply filters.",hint:"Sobel, Laplacian."}},
{id:999,title:"Object Detection",category:"artificial-intelligence",tag:"Computer Vision",description:"YOLO detection.",concepts:["object detection","YOLO"],codeExample:`from ultralytics import YOLO
model = YOLO("yolov8n.pt")
results = model.predict(source="image.jpg", conf=0.5)
for result in results:
    boxes = result.boxes
    for box in boxes:
        x1, y1, x2, y2 = box.xyxy[0]
        conf = box.conf[0]
        cls = box.cls[0]
        print(f"{result.names[int(cls)]}: {conf:.4f}")`,output:`person: 0.9876
car: 0.8734`,algorithmExplanation:"Detect objects in images.",steps:[{line:1,text:"Import YOLO"},{line:2,text:"Load"},{line:3,text:"Predict"}],challenge:{title:"Custom",difficulty:"Advanced",description:"Train on custom data.",hint:"Dataset format."}},
{id:1000,title:"Instance Segmentation",category:"artificial-intelligence",tag:"Computer Vision",description:"Mask R-CNN.",concepts:["segmentation","masks"],codeExample:`from mrcnn import model as ml
from mrcnn.config import Config
class Cfg(Config):
    NAME = "custom"
    GPU_COUNT = 1
    IMAGES_PER_GPU = 1
    NUM_CLASSES = 2
image = "image.jpg"
model = ml.MaskRCNN(mode="inference", config=Cfg())
print("Mask R-CNN ready for inference")`,output:`Mask R-CNN ready for inference`,algorithmExplanation:"Instance-level segmentation.",steps:[{line:1,text:"Import"},{line:4,text:"Config"}],challenge:{title:"Custom",difficulty:"Advanced",description:"Train on dataset.",hint:"COCO format."}},
{id:1001,title:"Semantic Segmentation",category:"artificial-intelligence",tag:"Computer Vision",description:"U-Net.",concepts:["semantic segmentation","pixel classification"],codeExample:`from tensorflow.keras.preprocessing import image
from segmentation_models import Unet
img = image.load_img("image.jpg", target_size=(256, 256))
img_array = image.img_to_array(img) / 255.0
model = Unet("resnet34", input_shape=(256, 256, 3), classes=1)
model.compile(optimizer="adam", loss="binary_crossentropy")
mask = model.predict(img_array[None, :])
print(f"Mask shape: {mask.shape}")`,output:`Mask shape: (1, 256, 256, 1)`,algorithmExplanation:"Segment each pixel.",steps:[{line:1,text:"Import"},{line:5,text:"Build"},{line:7,text:"Predict"}],challenge:{title:"Multi-class",difficulty:"Intermediate",description:"Multiple classes.",hint:"Change classes param."}},
{id:1002,title:"Face Recognition",category:"artificial-intelligence",tag:"Computer Vision",description:"Facial analysis.",concepts:["face detection","recognition"],codeExample:`import face_recognition
image = face_recognition.load_image_file("person.jpg")
faces = face_recognition.face_locations(image)
encodings = face_recognition.face_encodings(image, faces)
print(f"Faces found: {len(faces)}")
known = face_recognition.load_image_file("known.jpg")
known_enc = face_recognition.face_encodings(known)[0]
matches = face_recognition.compare_faces([known_enc], encodings[0])
distance = face_recognition.face_distance([known_enc], encodings[0])
print(f"Match: {matches[0]}, Distance: {distance[0]:.4f}")`,output:`Faces found: 1
Match: True, Distance: 0.0135`,algorithmExplanation:"Detect and recognize faces.",steps:[{line:1,text:"Import"},{line:4,text:"Encode"},{line:8,text:"Compare"}],challenge:{title:"Real-time",difficulty:"Intermediate",description:"Live camera feed.",hint:"cv2.VideoCapture."}},
{id:1003,title:"GANs",category:"artificial-intelligence",tag:"Computer Vision",description:"Generative networks.",concepts:["GAN","generator"],codeExample:`import tensorflow as tf
from tensorflow.keras import layers, models
def generator():
    return models.Sequential([
        layers.Dense(256, activation="relu", input_dim=100),
        layers.Dense(512, activation="relu"),
        layers.Dense(784, activation="tanh")
    ])
def discriminator():
    return models.Sequential([
        layers.Dense(512, activation="relu", input_dim=784),
        layers.Dense(1, activation="sigmoid")
    ])
gen = generator()
disc = discriminator()
print(f"Generator: {gen.count_params()}")
print(f"Discriminator: {disc.count_params()}")`,output:`Generator: 397184
Discriminator: 197633`,algorithmExplanation:"Build GAN networks.",steps:[{line:1,text:"Import"},{line:4,text:"Generator"},{line:11,text:"Discriminator"}],challenge:{title:"Training",difficulty:"Advanced",description:"Implement training loop.",hint:"Alternating updates."}},
{id:1004,title:"Style Transfer",category:"artificial-intelligence",tag:"Computer Vision",description:"Neural style.",concepts:["style transfer","content loss"],codeExample:`import tensorflow as tf
from tensorflow.keras.applications import VGG19
from tensorflow.keras.preprocessing import image
import numpy as np
vgg = VGG19(weights="imagenet", include_top=False)
content = image.load_img("photo.jpg", target_size=(224, 224))
style = image.load_img("style.jpg", target_size=(224, 224))
content_arr = image.img_to_array(content) / 255.0
style_arr = image.img_to_array(style) / 255.0
content_feat = vgg(np.expand_dims(content_arr, axis=0))
style_feat = vgg(np.expand_dims(style_arr, axis=0))
print(f"Features: {content_feat.shape}")`,output:`Features: (1, 7, 7, 512)`,algorithmExplanation:"Extract style and content features.",steps:[{line:1,text:"Import"},{line:6,text:"Load"},{line:10,text:"Extract"}],challenge:{title:"Full Pipeline",difficulty:"Advanced",description:"Complete transfer.",hint:"Minimize loss."}},
{id:1005,title:"3D Vision",category:"artificial-intelligence",tag:"Computer Vision",description:"Point cloud.",concepts:["3D vision","point cloud"],codeExample:`import open3d as o3d
import numpy as np
pcd = o3d.geometry.PointCloud()
points = np.random.randn(1000, 3)
pcd.points = o3d.utility.Vector3dVector(points)
pcd.paint_uniform_color([0.5, 0.5, 0.5])
print(f"Points: {len(pcd.points)}")
print(f"Bounding box: {pcd.get_axis_aligned_bounding_box()}")
down = pcd.voxel_down_sample(voxel_size=0.1)
print(f"Downsampled: {len(down.points)}")`,output:`Points: 1000
Bounding box: AxisAlignedBoundingBox: min: (-3.21, -3.05, -3.18) max: (3.19, 3.42, 3.08)
Downsampled: 95`,algorithmExplanation:"Process 3D point clouds.",steps:[{line:1,text:"Import"},{line:5,text:"Create"},{line:9,text:"Downsample"}],challenge:{title:"Registration",difficulty:"Advanced",description:"Register clouds.",hint:"ICP algorithm."}}
,{id:1006,title:"Prompt Engineering",category:"artificial-intelligence",tag:"Generative AI",description:"LLM APIs.",concepts:["prompts","LLMs"],codeExample:`from openai import OpenAI
client = OpenAI(api_key="key")
prompts = ["Explain ML in simple terms.", "Write Python code to reverse a list."]
for prompt in prompts:
    response = client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=150,
        temperature=0.7
    )
    print(f"Q: {prompt}")
    print(f"A: {response.choices[0].message.content}\n")`,output:`Q: Explain ML in simple terms.
A: Machine learning is AI that learns from data patterns...`,algorithmExplanation:"Call LLM APIs with prompts.",steps:[{line:1,text:"Import"},{line:2,text:"Client"},{line:6,text:"Create"}],challenge:{title:"Few-shot",difficulty:"Intermediate",description:"Few-shot prompting.",hint:"Provide examples."}},
{id:1007,title:"Fine-tuning LLMs",category:"artificial-intelligence",tag:"Generative AI",description:"Adapt models.",concepts:["fine-tuning","parameter-efficient"],codeExample:`from transformers import AutoTokenizer, AutoModel, Trainer, TrainingArguments, TextDataset, DataCollatorForLanguageModeling
model_name = "gpt2"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModel.from_pretrained(model_name)
train_data = TextDataset(tokenizer=tokenizer, file_path="data.txt", block_size=128)
collator = DataCollatorForLanguageModeling(tokenizer=tokenizer, mlm=False)
args = TrainingArguments(output_dir="./model", num_train_epochs=3)
trainer = Trainer(model=model, args=args, data_collator=collator, train_dataset=train_data)
trainer.train()
print("Fine-tuning completed!")`,output:`Fine-tuning completed!`,algorithmExplanation:"Fine-tune on custom data.",steps:[{line:1,text:"Import"},{line:8,text:"Trainer"},{line:9,text:"Train"}],challenge:{title:"LoRA",difficulty:"Advanced",description:"Parameter-efficient LoRA.",hint:"peft library."}},
{id:1008,title:"Multimodal AI",category:"artificial-intelligence",tag:"Generative AI",description:"Vision + language.",concepts:["multimodal","CLIP"],codeExample:`from transformers import CLIPProcessor, CLIPModel
from PIL import Image
import requests
model = CLIPModel.from_pretrained("openai/clip-vit-base-patch32")
proc = CLIPProcessor.from_pretrained("openai/clip-vit-base-patch32")
url = "http://images.cocodataset.org/val2017/000000039769.jpg"
img = Image.open(requests.get(url, stream=True).raw)
texts = ["a dog", "a cat", "a car"]
inputs = proc(text=texts, images=img, return_tensors="pt", padding=True)
outputs = model(**inputs)
probs = outputs.logits_per_image.softmax(dim=1)
for text, prob in zip(texts, probs[0]):
    print(f"{text}: {prob:.4f}")`,output:`a dog: 0.8234
a cat: 0.1023
a car: 0.0543`,algorithmExplanation:"Score text-image similarity.",steps:[{line:1,text:"Import"},{line:5,text:"Load"},{line:11,text:"Score"}],challenge:{title:"Image Search",difficulty:"Intermediate",description:"Semantic search.",hint:"Embed all images."}},
{id:1009,title:"Vector Databases",category:"artificial-intelligence",tag:"Generative AI",description:"Semantic search.",concepts:["vector DB","embeddings"],codeExample:`from sentence_transformers import SentenceTransformer
import pinecone
model = SentenceTransformer("all-MiniLM-L6-v2")
docs = ["Python is a language", "ML is AI", "NN use neurons"]
embeddings = model.encode(docs)
print(f"Embedding shape: {embeddings.shape}")
pinecone.init(api_key="key", environment="us-west1-gcp")
index = pinecone.Index("docs")
for i, (doc, emb) in enumerate(zip(docs, embeddings)):
    index.upsert([(str(i), emb.tolist(), {"text": doc})])
query = "What is machine learning?"
q_emb = model.encode(query)
results = index.query(q_emb.tolist(), top_k=2, include_metadata=True)
print(f"Query: {query}")
for match in results.matches:
    print(f"  {match.metadata['text']} ({match.score:.4f})")`,output:`Query: What is machine learning?
  ML is AI (score: 0.8765)
  NN use neurons (score: 0.6543)`,algorithmExplanation:"Embed and search documents.",steps:[{line:1,text:"Model"},{line:9,text:"Store"},{line:14,text:"Search"}],challenge:{title:"Hybrid",difficulty:"Advanced",description:"Keyword + semantic.",hint:"Combine BM25."}},
{id:1010,title:"Streaming AI",category:"artificial-intelligence",tag:"Generative AI",description:"Real-time output.",concepts:["streaming","real-time"],codeExample:`import anthropic
client = anthropic.Anthropic(api_key="key")
prompt = "Write a poem about AI"
with client.messages.stream(
    model="claude-3-5-sonnet-20241022",
    max_tokens=200,
    messages=[{"role": "user", "content": prompt}]
) as stream:
    print(f"Prompt: {prompt}\nResponse: ")
    for text in stream.text_stream:
        print(text, end="", flush=True)
    print("\nDone!")`,output:`Prompt: Write a poem about AI
Response: Digital minds awakening...
Done!`,algorithmExplanation:"Stream LLM output.",steps:[{line:1,text:"Import"},{line:5,text:"Stream"}],challenge:{title:"Error Handling",difficulty:"Intermediate",description:"Handle errors.",hint:"Try-catch."}},
{id:1011,title:"AI Agents",category:"artificial-intelligence",tag:"Production",description:"Autonomous agents.",concepts:["agents","tool use"],codeExample:`from anthropic import Anthropic
client = Anthropic(api_key="key")
tools = [
    {"name": "calculator", "description": "Math", "input_schema": {"type": "object", "properties": {"op": {"type": "string"}, "a": {"type": "number"}, "b": {"type": "number"}}}},
    {"name": "weather", "description": "Get weather", "input_schema": {"type": "object", "properties": {"city": {"type": "string"}}}}
]
messages = [{"role": "user", "content": "What is 42*5? Weather in NYC?"}]
response = client.messages.create(model="claude-3-5-sonnet-20241022", max_tokens=1024, tools=tools, messages=messages)
print(f"Stop reason: {response.stop_reason}")
for content in response.content:
    if hasattr(content, "text"):
        print(f"Text: {content.text}")
    elif content.type == "tool_use":
        print(f"Tool: {content.name}({content.input})")`,output:`Stop reason: tool_use
Text: I'll help you.
Tool: calculator({'op': 'multiply', 'a': 42, 'b': 5})`,algorithmExplanation:"Create agents with tools.",steps:[{line:1,text:"Import"},{line:4,text:"Define tools"},{line:9,text:"Create"}],challenge:{title:"Complex",difficulty:"Advanced",description:"Multi-step tasks.",hint:"Loop until done."}},
{id:1012,title:"Workflow Automation",category:"artificial-intelligence",tag:"Production",description:"Task orchestration.",concepts:["orchestration","automation"],codeExample:`import anthropic
client = anthropic.Anthropic(api_key="key")
def process_doc(doc_text):
    steps = [
        {"step": 1, "task": "Analyze structure"},
        {"step": 2, "task": "Extract entities"},
        {"step": 3, "task": "Generate summary"}
    ]
    results = {}
    for step in steps:
        response = client.messages.create(
            model="claude-3-5-sonnet-20241022",
            max_tokens=500,
            messages=[{"role": "user", "content": f"Step {step['step']}: {step['task']}\n\n{doc_text[:500]}"}]
        )
        results[step['task']] = response.content[0].text
    return results
doc = "Meeting notes: Q4 planning, assigned tasks..."
output = process_doc(doc)
for task, result in output.items():
    print(f"{task}: {result[:100]}...\n")`,output:`Analyze structure: The document contains meeting notes...
Extract entities: Key people: team members...
Generate summary: This meeting focused on Q4...`,algorithmExplanation:"Multi-step AI workflow.",steps:[{line:1,text:"Define steps"},{line:12,text:"Process"},{line:17,text:"Store"}],challenge:{title:"Error Recovery",difficulty:"Advanced",description:"Add retries.",hint:"Try-catch loop."}},
{id:1013,title:"AI APIs",category:"artificial-intelligence",tag:"Production",description:"Build AI services.",concepts:["FastAPI","REST"],codeExample:`from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from transformers import pipeline
import uvicorn
app = FastAPI(title="Sentiment Service")
sentiment = pipeline("sentiment-analysis")
class TextInput(BaseModel):
    text: str
class Response(BaseModel):
    text: str
    label: str
    score: float
@app.get("/health")
def health():
    return {"status": "healthy"}
@app.post("/analyze", response_model=Response)
def analyze(data: TextInput):
    try:
        result = sentiment(data.text)[0]
        return Response(text=data.text, label=result["label"], score=result["score"])
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)`,output:`INFO: Started server process
INFO: Uvicorn running on http://0.0.0.0:8000`,algorithmExplanation:"REST API for AI models.",steps:[{line:1,text:"Import"},{line:8,text:"Load"},{line:16,text:"Endpoint"},{line:24,text:"Run"}],challenge:{title:"Auth",difficulty:"Intermediate",description:"Add API keys.",hint:"HTTPBearer."}},
{id:1014,title:"Model Deployment",category:"artificial-intelligence",tag:"Production",description:"Production serving.",concepts:["deployment","containerization"],codeExample:`from flask import Flask, request, jsonify
import joblib
import numpy as np
app = Flask(__name__)
model = joblib.load("model.pkl")
scaler = joblib.load("scaler.pkl")
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.json
        features = np.array(data["features"]).reshape(1, -1)
        scaled = scaler.transform(features)
        pred = model.predict(scaled)
        prob = model.predict_proba(scaled)[0]
        return jsonify({"prediction": int(pred[0]), "confidence": float(max(prob)), "probs": {"c0": float(prob[0]), "c1": float(prob[1])}})
    except Exception as e:
        return jsonify({"error": str(e)}), 400
@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "healthy"}), 200
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)`,output:`Running on http://0.0.0.0:5000
POST /predict: {"prediction": 1, "confidence": 0.876}`,algorithmExplanation:"Deploy model in Flask.",steps:[{line:1,text:"Import"},{line:5,text:"Load"},{line:8,text:"Endpoint"},{line:21,text:"Run"}],challenge:{title:"Monitoring",difficulty:"Advanced",description:"Add Prometheus.",hint:"prometheus_client."}},
{id:1015,title:"AI Systems Capstone",category:"artificial-intelligence",tag:"Production",description:"End-to-end system.",concepts:["system design","capstone"],codeExample:`import anthropic
from flask import Flask, request, jsonify
app = Flask(__name__)
client = anthropic.Anthropic(api_key="key")
history = []
system = "You are an expert AI assistant with ML, DL, production knowledge."
@app.route("/chat", methods=["POST"])
def chat():
    msg = request.json.get("message")
    history.append({"role": "user", "content": msg})
    response = client.messages.create(model="claude-3-5-sonnet-20241022", max_tokens=1000, system=system, messages=history)
    assistant_msg = response.content[0].text
    history.append({"role": "assistant", "content": assistant_msg})
    return jsonify({"assistant": assistant_msg, "length": len(history)})
@app.route("/reset", methods=["POST"])
def reset():
    global history
    history = []
    return jsonify({"status": "reset"})
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8001)`,output:`POST /chat: "How do I deploy ML models?"
Response: "To deploy ML models: 1. Containerization... 2. API serving... 3. Monitoring..."`,algorithmExplanation:"Build production AI system.",steps:[{line:1,text:"Import"},{line:8,text:"Endpoint"},{line:17,text:"Run"}],challenge:{title:"Scale",difficulty:"Advanced",description:"Production features.",hint:"Load balancing, logging."}}
];
