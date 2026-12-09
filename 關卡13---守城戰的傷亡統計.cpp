/*城牆外的戰鬥剛結束，醫護營送來了 10 位傷兵。
每位傷兵都有一個「傷勢點數」（0~100 分），請幫醫護兵統計各等級的人數。
*/

/*
#include <iostream>

using namespace std;

int main()
{
	int status[3]{ 0,0,0 }; // 狀態:輕傷(light):0 ~ 59 , 重傷(severe):60 ~ 89 , 命危(critical):90 ~ 100
	int score[10]{};

	for (int i = 0; i < 10; i++)
	{
		cout << "請輸入傷病指數:";
		cin >> score[i];
	}

	for (int i = 0; i < 10; i++)
	{
		int num = score[i];
		if (num >= 0 && num <= 59) status[0]++;
		else if (num >= 60 && num <= 89) status[1]++;
		else if (num >= 90 && num <= 100) status[2]++;
	}

	cout << "Light:" << status[0] << endl;
	cout << "severe:" << status[1] << endl;
	cout << "critical:" << status[2] << endl;

	return 0;
}
*/