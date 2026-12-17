#include <iostream>
#include <string>

using namespace std;

int main()
{
	double damage[5] = { 0 };

	while (1)
	{
		for (int i = 0; i < 5; i++)
		{
			cout << "請輸入第" << i + 1 << "次傷害數值:";
			cin >> damage[i];
		}

		double max = damage[0];
		for (int i = 1; i < 5; i++) if (damage[i] > max) max = damage[i];

		cout << "最強一擊是:" << max << endl;
		break;
	}
	return 0;
}
