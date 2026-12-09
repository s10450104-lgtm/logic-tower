/*
冒險者公會正在評估一批新進冒險者的素質。
每一位冒險者都有一個「力量值」與「敏捷值」。
公會定義「優秀冒險者」的門檻是：力量大於 80 且 敏捷大於 70。
*/

/*
#include <iostream>

using namespace std;

int main()
{
	int n = 0;
	int data1[50]{};
	int data2[50]{};
	int elite = 0; //菁英冒險者

	cout << "請輸入有幾位冒險者:";
	cin >> n;

	for (int i = 0; i < n; i++)
	{
		cout << "請輸入第" << i + 1 << "位冒險者的力量及敏捷指數:";
		cin >> data1[i] >> data2[i];
	}

	for (int i = 0; i < n; i++)
	{
		int count1 = data1[i],count2 = data2[i];
		if (count1 > 80 && count2 > 70) elite++;
	}

	cout << "Elite:" << elite << endl;
	cout << "Elite ratio:" << ((double)elite / n) * 100 << "%" << endl;

	return 0;
}
*/