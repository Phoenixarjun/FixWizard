import unittest
from calculator_bug import divide

class TestCalculator(unittest.TestCase):
    def test_divide_zero(self):
        with self.assertRaises(ValueError):
            divide(10, 0)

if __name__ == '__main__':
    unittest.main()
