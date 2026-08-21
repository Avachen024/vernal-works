# VOC Tag Reference Skill

一个用于 VOC 标签体系生成前的数据分析辅助工具。

它读取评论、工单或客服会话文本，生成词频、关键词、主题分布和样本文本报告，帮助先理解数据，再设计标签体系。

## What is included

- `source/data_analysis.py`: 分析脚本
- `source/stopwords.txt`: 中文停用词表
- `USAGE.md`: 使用说明

## Typical use

```bash
python source/data_analysis.py --file ./reviews.xlsx --column text --output ./output/report.md
```

支持 `.xlsx`、`.xls` 和 `.csv` 文件。
