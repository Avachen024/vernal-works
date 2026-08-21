#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
VOC数据分析脚本
用于分析文本数据，生成结构化分析报告供标签体系生成参考
"""

import argparse
import os
import re
from collections import Counter
from pathlib import Path

import jieba
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer


def load_stopwords() -> set:
    """从文件加载停用词"""
    stopwords_path = Path(__file__).parent / 'stopwords.txt'
    if stopwords_path.exists():
        with open(stopwords_path, 'r', encoding='utf-8') as f:
            return set(line.strip() for line in f if line.strip())
    return set()


STOPWORDS = load_stopwords()


def load_data(file_path: str, column: str) -> pd.Series:
    """加载数据文件"""
    file_path = Path(file_path)

    if not file_path.exists():
        raise FileNotFoundError(f"文件不存在: {file_path}")

    suffix = file_path.suffix.lower()

    if suffix in ['.xlsx', '.xls']:
        df = pd.read_excel(file_path)
    elif suffix == '.csv':
        df = pd.read_csv(file_path)
    else:
        raise ValueError(f"不支持的文件格式: {suffix}，支持 .xlsx, .xls, .csv")

    if column not in df.columns:
        raise ValueError(f"列名 '{column}' 不存在，可用列名: {df.columns.tolist()}")

    return df[column].dropna().astype(str)


def basic_stats(texts: pd.Series) -> dict:
    """基础统计分析"""
    lengths = texts.str.len()

    return {
        'total_count': len(texts),
        'avg_length': round(lengths.mean(), 1),
        'median_length': round(lengths.median(), 1),
        'min_length': int(lengths.min()),
        'max_length': int(lengths.max()),
        'q25_length': round(lengths.quantile(0.25), 1),
        'q75_length': round(lengths.quantile(0.75), 1),
    }


def tokenize(text: str) -> list:
    """中文分词并过滤停用词"""
    # 移除特殊标记和URL
    text = re.sub(r'https?://\S+', '', text)
    text = re.sub(r'\[.*?\]', '', text)

    words = jieba.lcut(text)

    # 过滤停用词、数字和短词
    filtered = [
        w.strip() for w in words
        if w.strip() and len(w.strip()) >= 2
        and w.strip() not in STOPWORDS
        and not w.strip().isdigit()
        and not re.match(r'^[\d\.\-\+\*\/\=\%\$\#\@\!\?]+$', w.strip())
    ]

    return filtered


def word_frequency(texts: pd.Series, top_n: int = 100) -> list:
    """词频统计"""
    all_words = []

    for text in texts:
        words = tokenize(text)
        all_words.extend(words)

    counter = Counter(all_words)
    return counter.most_common(top_n)


def bigram_frequency(texts: pd.Series, top_n: int = 50) -> list:
    """二元词组频率"""
    all_bigrams = []

    for text in texts:
        words = tokenize(text)
        bigrams = [f"{words[i]}+{words[i+1]}" for i in range(len(words)-1)]
        all_bigrams.extend(bigrams)

    counter = Counter(all_bigrams)
    return counter.most_common(top_n)


def extract_keywords_tfidf(texts: pd.Series, top_n: int = 50) -> list:
    """TF-IDF关键词提取"""
    # 对每个文档分词
    docs = [' '.join(tokenize(text)) for text in texts]

    vectorizer = TfidfVectorizer(max_features=500)
    tfidf_matrix = vectorizer.fit_transform(docs)

    # 计算每个词的平均TF-IDF分数
    feature_names = vectorizer.get_feature_names_out()
    avg_scores = tfidf_matrix.mean(axis=0).A1

    # 排序并返回
    sorted_indices = avg_scores.argsort()[::-1][:top_n]

    return [(feature_names[i], round(avg_scores[i], 4)) for i in sorted_indices]


def sample_texts(texts: pd.Series, n: int = 10) -> list:
    """随机采样文本"""
    if len(texts) <= n:
        return texts.tolist()
    return texts.sample(n, random_state=42).tolist()


def topic_modeling_lda(texts: pd.Series, n_topics: int = 10) -> dict:
    """LDA主题模型 - 自动发现主题"""
    from sklearn.decomposition import LatentDirichletAllocation
    from sklearn.feature_extraction.text import CountVectorizer

    # 分词处理
    docs = [' '.join(tokenize(text)) for text in texts]

    # 构建文档-词项矩阵
    vectorizer = CountVectorizer(max_features=1000, min_df=2)
    doc_term_matrix = vectorizer.fit_transform(docs)

    # LDA建模
    lda = LatentDirichletAllocation(
        n_components=n_topics,
        random_state=42,
        max_iter=20,
        learning_method='online'
    )
    doc_topics = lda.fit_transform(doc_term_matrix)

    # 获取每个文档的主题分配
    doc_topic_labels = doc_topics.argmax(axis=1)

    # 提取每个主题的关键词和样本
    feature_names = vectorizer.get_feature_names_out()
    topics = {}

    for i in range(n_topics):
        # 获取主题的 top 关键词
        topic_word_scores = lda.components_[i]
        top_word_indices = topic_word_scores.argsort()[-10:][::-1]
        top_words = [feature_names[j] for j in top_word_indices]

        # 统计属于该主题的文档数
        topic_mask = doc_topic_labels == i
        count = topic_mask.sum()

        # 获取该主题的样本文本
        topic_texts = texts[topic_mask]
        samples = []
        for text in topic_texts.head(3):
            samples.append(text[:200] + '...' if len(text) > 200 else text)

        topics[f"主题{i+1}"] = {
            'keywords': top_words,
            'count': int(count),
            'samples': samples
        }

    return topics


def generate_report(
    file_path: str,
    column: str,
    stats: dict,
    word_freq: list,
    bigram_freq: list,
    tfidf_keywords: list,
    categories: dict,
    samples: list
) -> str:
    """生成Markdown格式分析报告"""

    report = f"""# 数据分析报告

## 数据来源
- **文件**: `{file_path}`
- **列名**: `{column}`
- **生成时间**: {pd.Timestamp.now().strftime('%Y-%m-%d %H:%M:%S')}

---

## 1. 基础统计

| 指标 | 值 |
|------|-----|
| 数据总量 | {stats['total_count']} 条 |
| 平均长度 | {stats['avg_length']} 字符 |
| 中位数长度 | {stats['median_length']} 字符 |
| 最短/最长 | {stats['min_length']} / {stats['max_length']} 字符 |
| 25%-75%分位 | {stats['q25_length']} - {stats['q75_length']} 字符 |

---

## 2. 高频词 Top 50

| 排名 | 词语 | 频次 |
|------|------|------|
"""

    for i, (word, count) in enumerate(word_freq[:50], 1):
        report += f"| {i} | {word} | {count} |\n"

    report += """
---

## 3. 高频词组 (Bigram) Top 30

| 排名 | 词组 | 频次 |
|------|------|------|
"""

    for i, (bigram, count) in enumerate(bigram_freq[:30], 1):
        report += f"| {i} | {bigram} | {count} |\n"

    report += """
---

## 4. TF-IDF 关键词 Top 30

这些关键词在区分不同文本时具有较高的重要性：

| 排名 | 关键词 | TF-IDF分数 |
|------|--------|-----------|
"""

    for i, (word, score) in enumerate(tfidf_keywords[:30], 1):
        report += f"| {i} | {word} | {score} |\n"

    report += """
---

## 5. 主题分布（LDA主题模型）

"""

    total = sum(cat['count'] for cat in categories.values())
    for cat_name, cat_data in sorted(categories.items(), key=lambda x: -x[1]['count']):
        if cat_data['count'] > 0:
            pct = round(cat_data['count'] / total * 100, 1)
            keywords_str = '、'.join(cat_data['keywords'][:8])
            report += f"### {cat_name} ({cat_data['count']}条, {pct}%)\n\n"
            report += f"**主题关键词**: {keywords_str}\n\n"
            if cat_data['samples']:
                report += "**典型样例**:\n"
                for sample in cat_data['samples']:
                    # 清理换行和多余空格
                    cleaned = re.sub(r'\s+', ' ', sample).strip()
                    report += f"> {cleaned}\n\n"

    report += """
---

## 6. 随机样本预览

以下是随机抽取的10条数据样本：

"""

    for i, sample in enumerate(samples, 1):
        cleaned = re.sub(r'\s+', ' ', sample).strip()
        if len(cleaned) > 300:
            cleaned = cleaned[:300] + '...'
        report += f"**样本 {i}**:\n> {cleaned}\n\n"

    report += """
---

## 7. 分析洞察

基于以上数据分析，可以观察到：

1. **数据规模**: 共 {total} 条文本数据
2. **高频话题**: 从高频词可以看出用户主要关注的内容领域
3. **主题分布**: 数据涵盖产品质量、物流配送、客服服务等多个维度
4. **文本特点**: 文本长度分布在 {q25}-{q75} 字符之间（中间50%）

建议在设计标签体系时：
- 优先覆盖高频词所代表的主题领域
- 参考主题分布调整标签的粒度和权重
- 使用实际文本表述作为标签示例
""".format(
        total=stats['total_count'],
        q25=stats['q25_length'],
        q75=stats['q75_length']
    )

    return report


def main():
    parser = argparse.ArgumentParser(description='VOC数据分析脚本')
    parser.add_argument('--file', '-f', required=True, help='数据文件路径 (.xlsx/.xls/.csv)')
    parser.add_argument('--column', '-c', default='text', help='文本列名 (默认: text)')
    parser.add_argument('--output', '-o', default=None, help='输出报告路径 (默认: output/data_analysis_report.md)')

    args = parser.parse_args()

    # 设置输出路径
    if args.output:
        output_path = args.output
    else:
        script_dir = Path(__file__).parent.parent
        output_path = script_dir / 'output' / 'data_analysis_report.md'

    print(f"正在加载数据: {args.file}")
    texts = load_data(args.file, args.column)
    print(f"成功加载 {len(texts)} 条数据")

    print("正在进行基础统计...")
    stats = basic_stats(texts)

    print("正在进行词频分析...")
    word_freq = word_frequency(texts)

    print("正在进行词组分析...")
    bigram_freq = bigram_frequency(texts)

    print("正在提取TF-IDF关键词...")
    tfidf_keywords = extract_keywords_tfidf(texts)

    print("正在进行LDA主题建模...")
    categories = topic_modeling_lda(texts)

    print("正在采样...")
    samples = sample_texts(texts)

    print("正在生成报告...")
    report = generate_report(
        file_path=args.file,
        column=args.column,
        stats=stats,
        word_freq=word_freq,
        bigram_freq=bigram_freq,
        tfidf_keywords=tfidf_keywords,
        categories=categories,
        samples=samples
    )

    # 确保输出目录存在
    output_path = Path(output_path)
    output_path.parent.mkdir(parents=True, exist_ok=True)

    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(report)

    print(f"\n分析报告已保存至: {output_path}")
    print("完成!")


if __name__ == '__main__':
    main()
