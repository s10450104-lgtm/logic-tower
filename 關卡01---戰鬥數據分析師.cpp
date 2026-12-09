/*
委託單：戰鬥數據分析師
這張委託單是冒險者公會發出的，他們想知道你最近 5 次攻擊裡，最強的一擊是多少傷害。

【任務目標】:
1.讓玩家手動輸入 5 次傷害數值。
2.程式要把這 5 個數字存起來。
3.最後告訴玩家：「你這 5 次攻擊中，最高傷害是 XXX！」
*/
//----------------------------------------------------------

/*
#include <iostream> 
#include <string>

using namespace std;

int main()
{
	double damage[5];
	double max = damage[0];

	while (1)
	{
		for (int i = 0; i < 5; i++)
		{
			cout << "請輸入第" << i + 1 << "次傷害數值:";
			cin >> damage[i];
		}
		for (int i = 0; i < 5; i++) if (damage[i] > max) max = damage[i];

		cout << "最強一擊是:" << max << endl;
		break;
	}
	return 0;
}
*/