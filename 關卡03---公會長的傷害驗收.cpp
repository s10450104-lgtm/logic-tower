/*戰鬥數據分析師
【目標：練習 累加總和 (+=) 與 計數器 (count)】
公會會長看著你剛剛的傷害紀錄說：「最強一擊是 63 沒錯，但你整場戰鬥總共打了多少輸出？平均一拳打多少？有沒有哪幾下是在抓癢？」 
請幫會長算出這些數據。
*/

/*
#include <iostream>
#include <string>

using namespace std;

int main()
{
	double damage[5] = {0};
	double max = damage[0];
	double t_damage = 0.0;// 總傷害
	double w_damage = 0.0;// 刮痧

	while (1)
	{
		for (int i = 0; i < 5; i++)
		{
			cout << "請輸入第" << i + 1 << "次傷害數值:";
			cin >> damage[i];
			t_damage += damage[i];
			if (damage[i] < 20) w_damage++;
		}
		for (int i = 0; i < 5; i++) if (damage[i] > max) max = damage[i];

		cout << "最強一擊是:" << max << endl;
		break;
	}
	cout << "平均傷害為:" << t_damage / 5.0 << endl;
	cout << "你總共刮了:" << w_damage << "次" << endl;


	return 0;
}
*/