import { Button, Card, Divider, List, Space, Tag, Typography } from 'antd';
import { RedoOutlined } from '@ant-design/icons';
import type { AbilityDetail } from '../../types/questionnaire';
import type { MatchResult } from '../../types/result';

type ResultSummaryProps = {
  result: MatchResult;
  abilities?: AbilityDetail[];
  onRestart?: () => void;
};

const { Title, Paragraph, Text } = Typography;

const ResultSummary: React.FC<ResultSummaryProps> = ({ result, abilities = [], onRestart }) => {
  const abilityDictionary = new Map<string, AbilityDetail>(
    abilities.map((ability) => [ability.ability, ability]),
  );

  const resolveAbilityDescription = (ability: string): string | undefined =>
    abilityDictionary.get(ability)?.description;

  const resolveCareers = (ability: string): string[] | undefined =>
    abilityDictionary.get(ability)?.careers;

  const renderDevelopmentAdvice = () => {
    if (Array.isArray(result.developmentAdvice)) {
      return (
        <List
          size="small"
          dataSource={result.developmentAdvice}
          renderItem={(item) => <List.Item>{item}</List.Item>}
        />
      );
    }
    return <Paragraph>{result.developmentAdvice}</Paragraph>;
  };

  return (
    <Space direction="vertical" size="large" className="result-summary">
      <Card>
        <Space direction="vertical" size="small">
          <Title level={3}>{result.personality.name}</Title>
          <Paragraph>{result.personality.description}</Paragraph>
          <Divider />
          <Title level={4}>发展建议</Title>
          {renderDevelopmentAdvice()}
        </Space>
      </Card>

      <Card title="优势能力 Top 3">
        <List
          itemLayout="vertical"
          dataSource={result.topAbilities}
          renderItem={(item) => (
            <List.Item>
              <Space direction="vertical" size="small" style={{ width: '100%' }}>
                <Space align="center" size="middle" wrap>
                  <Title level={4} style={{ margin: 0 }}>
                    {item.label}
                  </Title>
                  <Tag color="purple">得分 {item.score}</Tag>
                </Space>
                {resolveAbilityDescription(item.ability) ? (
                  <Paragraph type="secondary">
                    {resolveAbilityDescription(item.ability)}
                  </Paragraph>
                ) : null}
                {resolveCareers(item.ability)?.length ? (
                  <Space size={[8, 8]} wrap>
                    {resolveCareers(item.ability)!.map((career) => (
                      <Tag key={career} color="geekblue">
                        {career}
                      </Tag>
                    ))}
                  </Space>
                ) : null}
              </Space>
            </List.Item>
          )}
        />
      </Card>

      <Card title="职业推荐">
        {result.recommendedCareers.length ? (
          <Space size={[8, 12]} wrap>
            {result.recommendedCareers.map((career) => (
              <Tag key={career} color="cyan">
                {career}
              </Tag>
            ))}
          </Space>
        ) : (
          <Paragraph type="secondary">暂无具体推荐，建议进一步完善问卷。</Paragraph>
        )}
      </Card>

      <Card title="全部维度得分">
        <List
          size="small"
          dataSource={Object.entries(result.scores)}
          renderItem={([ability, score]) => (
            <List.Item>
              <Space size="small">
                <Text strong>{ability}</Text>
                <Text type="secondary">得分 {score}</Text>
              </Space>
            </List.Item>
          )}
        />
      </Card>

      {onRestart ? (
        <div className="result-summary__actions">
          <Button icon={<RedoOutlined />} onClick={onRestart}>
            重新测评
          </Button>
        </div>
      ) : null}
    </Space>
  );
};

export default ResultSummary;
