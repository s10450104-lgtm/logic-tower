#include <iostream>
#include <cstdio>

using namespace std;

/*
int isBachelorNum(int n)
{
    int dig[10] = { 0 };
    if (n < 0) n = -n;
    if (n == 0) return(true);

    while (n > 0)
    {
        int temp = n % 10;
        if (dig[temp] > 0) return(false);

        dig[temp]++;
        n /= 10;
    }
    return(true);
}

int main()
{
    int n;
    while (cin >> n) {
        if (n < 0) n = -n;
        cout << (isBachelorNum(n) ? "Yes" : "No") << endl;
    }
    return 0;
}
*/