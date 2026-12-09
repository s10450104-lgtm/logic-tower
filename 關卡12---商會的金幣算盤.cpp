#include <iostream>
#include <iomanip>

using namespace std;

/*
void showBusinessNum(long long n) 
{

    // Put your code below
    // 可以看成 1000 進位！
    // 1,234,567
    if (n == 0)
    {
        cout << "0";
        return;
    }

    bool isNegative = false;

    if (n < 0)
    {
        isNegative = true;
        cout << "(";
        n = -n;
    }

    int count = 0;
    long long parts[20]{ 0 };
    while (n > 0)
    {
        parts[count] = n % 1000;
        n /= 1000;
        count++;
    }

    for (int x = count - 1; x >= 0; x--)
    {
        if (x == count - 1) cout << parts[x];
        else
        {
            cout << ",";
            cout << setfill('0') << setw(3) << parts[x];
            /*
            if (parts[x] < 10) cout << "00" << parts[x];
            else if (parts[x] < 100) cout << "0" << parts[x];
            else cout << parts[x];
            */
/*
        }
    }
    if (isNegative == true) cout << ")";
}

int main()
{
    long long n;
    while (cin >> n) {
        showBusinessNum(n);
        cout << endl;
    }

    return 0;
} 
*/