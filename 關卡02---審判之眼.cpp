/*【審判之眼】 (The Eye of Judgment)
在一堆混亂的數值中，精準找出「最強者」與「合格者」。
*/

/*
#include <iostream>
#include <string>
#include <iomanip>
#include <conio.h>

using namespace std;

int main()
{
	double statue[5]{};
	double max = 0.0;
	double pass = 0.0;

	cout << "請輸入5個數值:";

	for (int i = 0; i < 5; i++)
	{
		cin >> statue[i];
		if (statue[i] >= 60.0) pass++;
	}
	
	for (int i = 0; i < 5; i++) if (max < statue[i]) max = statue[i];

	cout << "最強者是:" << max << endl;
	cout << "合格者有" << pass << "位" << endl;


	return 0;
}
*/