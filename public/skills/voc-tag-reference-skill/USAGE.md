# VOC Tag Reference Skill 使用说明

## 适合场景

- 生成 VOC 标签体系前，先看清文本里反复出现的问题和表达
- 分析评论、客服记录、工单、调研反馈等文本数据
- 为后续标签设计、归类规则和示例句提供参考

## 使用方式

准备一个表格文件，并确认文本所在列名，例如 `text`。

```bash
python source/data_analysis.py --file ./reviews.xlsx --column text --output ./output/report.md
```

## 输出内容

- 基础文本统计
- 高频词
- 高频二元词组
- TF-IDF 关键词
- LDA 主题分布
- 随机样本预览
- 标签体系设计建议

## 注意

这个工具不直接生成最终标签体系。它更适合作为前置分析，让标签设计基于真实数据分布。
