from rest_framework import viewsets, permissions, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Product, Category
from .serializers import ProductSerializer, CategorySerializer

class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category', 'product_type', 'condition', 'price']
    search_fields = ['title', 'description']
    ordering_fields = ['price', 'created_at', 'priority_score']

    def get_queryset(self):
        queryset = Product.objects.filter(is_available=True)
        # Filter by college if user is authenticated
        # if self.request.user.is_authenticated and self.request.user.college:
        #      queryset = queryset.filter(seller__college=self.request.user.college)
        return queryset

    def perform_create(self, serializer):
        serializer.save(seller=self.request.user, is_available=True)
